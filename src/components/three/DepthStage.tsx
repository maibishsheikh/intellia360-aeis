'use client';

import { useEffect, useRef, useState } from 'react';
import type { Pointer, Progress } from './types';
import type { DepthSceneHandle } from './DepthScene';

type Props = {
  variant: 'hero' | 'journey';
  className?: string;
};

/** Anything that carries words, an icon button or a control. */
const TEXT_SELECTOR =
  'h1,h2,h3,h4,h5,h6,p,a,button,li,label,input,textarea,select,video,figcaption,blockquote,strong';

/**
 * Paints the canvas mask: opaque everywhere the layer may show, transparent over
 * every text box in the section. The 3D stays atmosphere — it can never sit on a
 * headline, a paragraph, a button or a nav item, and its edges dissolve into fog.
 */
function paintMask(host: HTMLElement) {
  const section = host.closest('section');
  if (!section) return;

  const bounds = section.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;

  const scale = 3;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bounds.width / scale));
  canvas.height = Math.max(1, Math.round(bounds.height / scale));

  const context = canvas.getContext('2d');
  if (!context) return;

  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.filter = 'blur(11px)';
  context.fillStyle = '#000000';

  const pad = 30;
  section.querySelectorAll<HTMLElement>(TEXT_SELECTOR).forEach((node) => {
    const box = node.getBoundingClientRect();
    if (box.width < 4 || box.height < 4) return;
    if (box.bottom < bounds.top || box.top > bounds.bottom) return;

    context.fillRect(
      (box.left - bounds.left - pad) / scale,
      (box.top - bounds.top - pad) / scale,
      (box.width + pad * 2) / scale,
      (box.height + pad * 2) / scale,
    );
  });

  const url = `url(${canvas.toDataURL()})`;
  host.style.setProperty('mask-image', url);
  host.style.setProperty('-webkit-mask-image', url);
  host.style.setProperty('mask-size', '100% 100%');
  host.style.setProperty('-webkit-mask-size', '100% 100%');
  host.style.setProperty('mask-repeat', 'no-repeat');
  host.style.setProperty('-webkit-mask-repeat', 'no-repeat');
}

/**
 * Hosts the WebGL depth layer for a section.
 *
 * The layer only mounts when it can add something: the visitor has not asked for
 * reduced motion, the browser can create a WebGL context, and the section is
 * within reach of the viewport. Every other case keeps the flat CSS design,
 * which is complete on its own.
 */
export default function DepthStage({ variant, className = '' }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<DepthSceneHandle | null>(null);
  const progress = useRef<number>(0);
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let webgl = false;
    try {
      const probe = document.createElement('canvas');
      webgl = Boolean(probe.getContext('webgl2') ?? probe.getContext('webgl'));
    } catch {
      webgl = false;
    }
    if (!webgl) return;

    const syncMotion = () => setEnabled(!motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener('change', syncMotion);

    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: '260px 0px' },
    );
    observer.observe(element);

    // The mask follows the real layout, so it is rebuilt whenever that layout can move.
    const section = element.closest('section');
    const repaint = () => paintMask(element);
    repaint();
    const layoutObserver = new ResizeObserver(repaint);
    if (section) layoutObserver.observe(section);
    if (document.fonts?.ready) void document.fonts.ready.then(repaint);
    const settle = window.setTimeout(repaint, 1200);

    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      progress.current = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onPointerLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      motionQuery.removeEventListener('change', syncMotion);
      observer.disconnect();
      layoutObserver.disconnect();
      window.clearTimeout(settle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // three.js is imported only once the layer is actually needed.
  useEffect(() => {
    if (!enabled) return;
    const element = canvas.current;
    if (!element) return;

    let cancelled = false;
    const progressRef: Progress = {
      get current() {
        return progress.current;
      },
    } as Progress;
    const pointerRef = pointer.current;

    import('./DepthScene').then(({ createDepthScene }) => {
      if (cancelled) return;
      scene.current = createDepthScene({
        canvas: element,
        variant,
        progress: progressRef,
        pointer: pointerRef,
      });
    });

    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [enabled, variant]);

  useEffect(() => {
    scene.current?.setPaused(!visible);
  }, [visible]);

  return (
    <div ref={host} aria-hidden className={`pointer-events-none ${className}`}>
      {enabled && <canvas ref={canvas} className="block h-full w-full" />}
    </div>
  );
}

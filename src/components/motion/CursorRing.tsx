'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A lagging ring that trails the pointer. Purely decorative: the native cursor
 * stays visible, and it is absent on touch devices and for reduced motion.
 */
export default function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const element = ring.current;
    if (!element) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;

    const loop = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      element.style.transform = 'translate3d(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px, 0) translate(-50%, -50%)';
      frame = window.requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      setActive(true);
      const target = event.target as HTMLElement | null;
      const interactive = Boolean(target && target.closest('a, button, [role="button"]'));
      element.style.width = interactive ? '52px' : '26px';
      element.style.height = interactive ? '52px' : '26px';
      element.style.borderColor = interactive ? 'rgb(201 184 255 / 0.9)' : 'rgb(255 255 255 / 0.45)';
    };

    const onLeave = () => setActive(false);

    frame = window.requestAnimationFrame(loop);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full border transition-[width,height,border-color] duration-300"
      style={{ width: 26, height: 26, borderColor: 'rgb(255 255 255 / 0.45)', opacity: active ? 1 : 0 }}
    />
  );
}

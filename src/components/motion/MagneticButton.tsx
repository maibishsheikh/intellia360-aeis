'use client';

import { useEffect, useRef } from 'react';

/**
 * Pulls its child a few pixels toward the cursor. Wraps a real link or button,
 * so the markup and the text inside are untouched.
 */
export default function MagneticButton({ children, strength = 14, className = '' }: { children: React.ReactNode; strength?: number; className?: string }) {
  const host = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const apply = () => {
      frame = 0;
      element.style.transform = 'translate3d(' + targetX.toFixed(2) + 'px, ' + targetY.toFixed(2) + 'px, 0)';
    };

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      targetX = Math.max(-1, Math.min(1, dx)) * strength;
      targetY = Math.max(-1, Math.min(1, dy)) * strength * 0.6;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const reset = () => {
      targetX = 0;
      targetY = 0;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    element.addEventListener('pointermove', onMove, { passive: true });
    element.addEventListener('pointerleave', reset);
    return () => {
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerleave', reset);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [strength]);

  return (
    <span ref={host} className={'inline-flex transition-transform duration-300 ease-out ' + className}>
      {children}
    </span>
  );
}

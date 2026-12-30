'use client';

import { useEffect, useRef } from 'react';

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  max?: number;
};

/**
 * Gives a card physical presence: it leans towards the cursor and lifts on the
 * Z axis, so the page reads as a stack of objects rather than flat panels.
 * Touch devices and reduced-motion visitors get the untouched card.
 */
export default function Tilt3D({ children, className = '', max = 7 }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (motionQuery.matches || !hoverQuery.matches) return;

    let frame = 0;
    let nextX = 0;
    let nextY = 0;

    const apply = () => {
      frame = 0;
      element.style.setProperty('--tilt-x', `${nextY.toFixed(2)}deg`);
      element.style.setProperty('--tilt-y', `${nextX.toFixed(2)}deg`);
    };

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
      const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
      nextX = offsetX * max * 2;
      nextY = -offsetY * max * 2;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const reset = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      element.style.setProperty('--tilt-x', '0deg');
      element.style.setProperty('--tilt-y', '0deg');
    };

    element.addEventListener('pointermove', onMove, { passive: true });
    element.addEventListener('pointerleave', reset);

    return () => {
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerleave', reset);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [max]);

  return (
    <div ref={host} className={`tilt3d ${className}`}>
      <div className="tilt3d-inner">{children}</div>
    </div>
  );
}

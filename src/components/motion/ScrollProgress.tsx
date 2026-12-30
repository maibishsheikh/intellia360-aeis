'use client';

import { useEffect, useRef } from 'react';

/** Thin rail on the right edge: how far through the page you are. */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      element.style.transform = 'scaleY(' + progress.toFixed(4) + ')';
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed right-4 top-1/2 z-40 hidden h-40 w-px -translate-y-1/2 bg-white/15 lg:block">
      <div ref={bar} className="h-full w-full origin-top bg-lavender" style={{ transform: 'scaleY(0)' }} />
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * A single short beat on first paint - never more than 1.2s, skipped entirely
 * for reduced-motion visitors and for repeat visits in the same session.
 */
export default function IntroLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (sessionStorage.getItem('intellia:intro')) return;
    sessionStorage.setItem('intellia:intro', '1');
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          aria-hidden
          className="fixed inset-0 z-[200] grid place-items-center bg-[#120a33]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center gap-5">
            <span className="block size-9 rounded-lg border border-white/25 bg-white/[0.06]" />
            <span className="block h-px w-40 overflow-hidden bg-white/15">
              <motion.span
                className="block h-full w-full origin-left bg-lavender"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

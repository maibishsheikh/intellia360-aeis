'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Stagger within a section, in seconds. */
  delay?: number;
};

/**
 * A photograph that arrives: the frame wipes open from the bottom edge upward
 * while the image itself settles from 1.06 to 1.0. Reduced motion gets the
 * finished photograph with no animation at all.
 *
 * The observer sits on an unclipped wrapper: a clipped element has no
 * intersection of its own, so watching the clipped node would never fire.
 */
export default function PhotoReveal({ children, className = '', delay = 0 }: Props) {
  const reduce = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const inView = useInView(host, { once: true, amount: 0.1 });

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={host} className={className}>
      <motion.div
        className="h-full w-full"
        initial={false}
        animate={{ clipPath: inView ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      >
        <motion.div
          className="h-full w-full"
          initial={false}
          animate={{ scale: inView ? 1 : 1.06 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}

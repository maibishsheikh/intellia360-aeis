'use client';

import { motion } from 'framer-motion';

type Props = {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
  trigger?: 'mount' | 'inView';
};

/**
 * Word-by-word reveal for a heading. The words are the original string split on
 * spaces and rejoined with real spaces, so the rendered text is unchanged.
 */
export default function KineticHeadline({ text, className = '', delay = 0, step = 0.055, trigger = 'inView' }: Props) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, index) => (
        <span key={word + '-' + index}>
          <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: '108%' }}
              {...(trigger === 'mount'
                ? { animate: { y: '0%' } }
                : { whileInView: { y: '0%' }, viewport: { once: true, amount: 0.4 } })}
              transition={{ duration: 0.85, delay: delay + index * step, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

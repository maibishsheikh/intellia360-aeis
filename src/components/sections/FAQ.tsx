'use client';

import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircleQuestion } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeadingHome from '@/components/ui/SectionHeadingHome';
import { faqs } from '@/data/programme';

/** Plus that becomes a minus: the vertical stroke rotates out and fades. */
function MorphMark({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
        open ? 'bg-royal text-white' : 'bg-lavender-soft text-royal'
      }`}
    >
      <span className="relative block size-[15px]">
        <span className="absolute left-0 top-1/2 h-[1.75px] w-full -translate-y-1/2 rounded-full bg-current" />
        <span
          className={`absolute left-1/2 top-0 h-full w-[1.75px] -translate-x-1/2 rounded-full bg-current transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'
          }`}
        />
      </span>
    </span>
  );
}

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const reduce = useReducedMotion();

  // WAI-ARIA accordion keyboard support: arrows, Home and End move between headers.
  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = faqs.length - 1;
    const target =
      event.key === 'ArrowDown' ? (index === last ? 0 : index + 1)
      : event.key === 'ArrowUp' ? (index === 0 ? last : index - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (target === null) return;
    event.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <section id="faqs" aria-labelledby="faq-title" className="chapter-white section">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeadingHome
              id="faq-title"
              eyebrow="FAQs"
              title="Frequently Asked Questions"
              className="[&>h2]:max-w-[14ch]"
            />
            <div className="body mt-5 text-muted">
              Clear answers for families exploring AEIS preparation. Always refer to official MOE and SEAB sources for
              the latest requirements.
            </div>
            <div className="mt-8 rounded-xl border border-line p-6 sm:p-7">
              <span className="grid size-11 place-items-center rounded-lg bg-mist text-royal">
                <MessageCircleQuestion aria-hidden size={21} />
              </span>
              <p className="mt-4 text-lg font-bold text-ink">Still have questions?</p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">
                Our academic team can talk you through levels, preparation timelines and next steps.
              </p>
              <Button href="#contact" intent="counsellor" size="md" className="mt-5">
                Talk to an AEIS Counsellor
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-line">
            {faqs.map((faq, i) => {
              const open = active === i;
              const buttonId = `${baseId}-q${i}`;
              const panelId = `${baseId}-a${i}`;
              return (
                <li
                  key={faq.q}
                  className={`border-b border-line transition-colors duration-300 ${
                    open ? 'bg-mist/80' : 'bg-white hover:bg-mist/40'
                  }`}
                >
                  <h3>
                    <button
                      ref={(el) => {
                        buttons.current[i] = el;
                      }}
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setActive(open ? null : i)}
                      onKeyDown={(event) => onKeyDown(event, i)}
                      className="flex w-full items-center justify-between gap-5 px-4 py-5 text-left text-base font-bold text-ink sm:px-6 sm:text-[17px]"
                    >
                      <span className="flex items-baseline gap-4">
                        <span aria-hidden className="text-sm font-bold tabular-nums text-royal">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {faq.q}
                      </span>
                      <MorphMark open={open} />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={
                          reduce
                            ? { duration: 0 }
                            : {
                                height: { type: 'spring', stiffness: 420, damping: 38, mass: 0.9 },
                                opacity: { duration: 0.2, ease: 'easeOut' },
                              }
                        }
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-6 text-[15px] leading-relaxed text-muted sm:pl-[3.75rem] sm:pr-16">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

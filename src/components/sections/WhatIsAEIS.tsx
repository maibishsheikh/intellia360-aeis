import { Info } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeadingHome from '@/components/ui/SectionHeadingHome';
import { aeisLevels } from '@/data/programme';

export default function WhatIsAEIS() {
  return (
    <section id="aeis" aria-labelledby="aeis-title" className="chapter-mist section relative overflow-hidden">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Heading and the scope note hold the left; the two level blocks stack right. */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeadingHome
                id="aeis-title"
                index="04"
                eyebrow="What is AEIS?"
                title="Understanding the AEIS Examination"
              />
              <Reveal delay={0.1} className="body mt-6 text-muted">
                The Admissions Exercise for International Students (AEIS) is a Singapore Ministry of Education
                admissions exercise for international students seeking entry into government primary and secondary
                schools.
              </Reveal>

            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-5 sm:grid-cols-2">
              {aeisLevels.map(({ icon: Icon, title, description, levels }, i) => {
                const dark = i === 0;
                return (
                  <Reveal as="li" key={title} delay={i * 0.1} className="h-full">
                    <article
                      className={`flex h-full flex-col rounded-xl p-7 sm:p-8 ${
                        dark
                          ? 'bg-deep text-white'
                          : 'border border-line bg-white text-ink'
                      }`}
                    >
                      <span
                        className={`grid size-11 place-items-center rounded-lg ${
                          dark ? 'bg-white/10 text-lavender' : 'bg-lavender-soft text-royal'
                        }`}
                      >
                        <Icon aria-hidden size={21} strokeWidth={1.7} />
                      </span>

                      <h3 className={`h3 mt-6 ${dark ? 'text-white' : 'text-ink'}`}>{title}</h3>
                      <p className={`mt-1 text-[13px] font-medium ${dark ? 'text-white/55' : 'text-muted'}`}>
                        {levels.length} admission levels
                      </p>

                      <p className={`body mt-5 text-[15px] ${dark ? 'text-white/70' : 'text-muted'}`}>{description}</p>

                      <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${title} levels`}>
                        {levels.map((level) => (
                          <li
                            key={level}
                            className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold tabular-nums ${
                              dark
                                ? 'bg-white/[0.08] text-lavender'
                                : 'border border-line bg-mist text-deep'
                            }`}
                          >
                            {level}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>

        <Reveal delay={0.2}>
          <div role="note" className="mt-12 flex items-start gap-3 border-t border-line pt-6">
            <Info aria-hidden size={17} className="mt-0.5 shrink-0 text-royal" />
            <p className="text-[13.5px] leading-relaxed text-muted">
              <strong className="font-semibold text-ink">Important: </strong>
              Eligibility, assessment requirements and placement depend on the official Singapore MOE process and
              applicable criteria.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

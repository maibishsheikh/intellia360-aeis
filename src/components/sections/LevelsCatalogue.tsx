'use client';

import Link from 'next/link';
import { ArrowRight, Lock, Calculator, BookOpen, type LucideIcon } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeadingHome from '@/components/ui/SectionHeadingHome';
import AvailabilityBadge from '@/components/catalogue/AvailabilityBadge';
import { levelsByStage, getSubjectsForLevel, getModulesFor } from '@/data/catalogue';
import type { LearningLevel, LearningSubject } from '@/data/catalogue/types';

/** Homepage catalogue — levels first, subjects nested under each. */
const subjectIcons: Record<string, LucideIcon> = {
  mathematics: Calculator,
  english: BookOpen,
};

const stageTitle: Record<'primary' | 'secondary', string> = {
  primary: 'Primary school',
  secondary: 'Secondary school',
};

const stageSubtitle: Record<'primary' | 'secondary', string> = {
  primary: 'Admission levels P2 to P5',
  secondary: 'Admission levels Sec 1 to Sec 3',
};

export default function LevelsCatalogue() {
  const grouped = levelsByStage();

  return (
    <section id="catalogue" aria-labelledby="catalogue-title" className="chapter-mist section">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeadingHome
              id="catalogue-title"
              eyebrow="Our Catalogue"
              title="Browse by AEIS admission level"
              className="[&>h2]:max-w-[16ch]"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-3">
            <Reveal delay={0.1} className="body text-muted">
              Pick the level your child is preparing for — each level opens its own set of subject modules. Levels are
              labelled honestly as Available, Coming soon or Planned.
            </Reveal>
          </div>
        </div>

        <div className="mt-16 space-y-14">
          {grouped.map(({ stage, items }) => (
            <div key={stage}>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="text-[1.35rem] font-extrabold tracking-tight text-ink">{stageTitle[stage]}</h3>
                  <p className="text-[13.5px] text-muted">{stageSubtitle[stage]}</p>
                </div>
                <span className="index-mark">{items.length} levels</span>
              </div>

              <div className="grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
                {items.map((level, i) => (
                  <LevelCatalogueCard key={level.id} level={level} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Honest scope note */}
        <Reveal className="mt-16">
          <div className="border-t border-line pt-6 text-[13px] leading-relaxed text-muted">
            <strong className="text-ink">Grade and target are separate.</strong>{' '}
            The level on a module describes the learning content, not an admission guarantee. The AEIS Primary
            admissions test assesses the level immediately below the one being applied for — confirm the right level
            with official{' '}
            <a href="https://www.moe.gov.sg" target="_blank" rel="noopener noreferrer" className="text-royal underline">
              MOE
            </a>{' '}
            and{' '}
            <a href="https://www.seab.gov.sg" target="_blank" rel="noopener noreferrer" className="text-royal underline">
              SEAB
            </a>{' '}
            guidance.
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- */

function LevelCatalogueCard({ level, index }: { level: LearningLevel; index: number }) {
  const subjects = getSubjectsForLevel(level.id);
  const available = level.availability === 'available';

  return (
    <Reveal delay={index * 0.05} className="h-full">
      <article className="group flex h-full flex-col border-t border-ink/15 pt-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="block text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-ink">
              {level.code}
            </span>
            <span className="mt-1 block text-[13px] font-semibold text-muted">{level.label}</span>
          </div>
          <AvailabilityBadge availability={level.availability} />
        </div>

        <div className="mt-5 flex flex-1 flex-col">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-muted">Subjects</p>
          {subjects.length === 0 ? (
            <p className="mt-2 text-sm text-muted">No subjects yet.</p>
          ) : (
            <ul className="mt-2 flex flex-1 flex-col">
              {subjects.map((subject) => (
                <li key={subject.id}>
                  <SubjectRow
                    level={level}
                    subject={subject}
                    moduleCount={getModulesFor(level.id, subject.id).length}
                    availableCount={
                      getModulesFor(level.id, subject.id).filter((m) => m.availability === 'available').length
                    }
                  />
                </li>
              ))}
            </ul>
          )}

          <Link
            href={`/learn/${level.id}`}
            className={`mt-4 inline-flex min-h-10 max-sm:min-h-11 items-center justify-between gap-1.5 border-t border-line pt-3 text-[13px] font-semibold transition-colors ${
              available ? 'text-royal hover:text-royal-dark' : 'text-muted hover:text-royal'
            }`}
            aria-label={`Open ${level.label} catalogue`}
          >
            {available ? (
              <>
                Open {level.code}
                <ArrowRight aria-hidden size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <Lock aria-hidden size={12} />
                  {level.availability === 'planned' ? 'Planned' : 'Coming soon'}
                </span>
              </>
            )}
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

function SubjectRow({
  level, subject, moduleCount, availableCount,
}: {
  level: LearningLevel;
  subject: LearningSubject;
  moduleCount: number;
  availableCount: number;
}) {
  const Icon = subjectIcons[subject.id] ?? BookOpen;
  const launchable = availableCount > 0;

  const content = (
    <div
      className={`flex items-center gap-2 border-b border-line/70 py-2.5 max-sm:min-h-11 ${
        launchable ? 'text-ink' : 'text-muted'
      }`}
    >
      <Icon aria-hidden size={14} className={launchable ? 'text-royal' : 'text-muted/70'} />
      <span className="flex-1 text-[13px] font-semibold">{subject.label}</span>
      <span className="text-[11px] font-semibold tabular-nums text-muted">
        {availableCount} / {moduleCount}
      </span>
    </div>
  );

  return launchable ? (
    <Link href={`/learn/${level.id}/${subject.id}`} aria-label={`${subject.label} for ${level.label}`}>
      {content}
    </Link>
  ) : (
    content
  );
}

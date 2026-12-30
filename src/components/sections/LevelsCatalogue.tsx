'use client';

import Link from 'next/link';
import { ArrowRight, Lock, Calculator, BookOpen, type LucideIcon } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeadingHome from '@/components/ui/SectionHeadingHome';
import AvailabilityBadge from '@/components/catalogue/AvailabilityBadge';
import LevelHeroScene from '@/components/catalogue/LevelHeroScene';
import { levelsByStage, getSubjectsForLevel, getModulesFor } from '@/data/catalogue';
import type { LearningLevel, LearningSubject } from '@/data/catalogue/types';
import { getLevelVisual } from '@/data/catalogue/levelVisuals';

/**
 * Homepage catalogue — levels first, subjects nested under each.
 *
 * Each level card is wholly clickable (stretched-link pattern): clicking
 * anywhere on the card navigates to /learn/{levelId}. The individual
 * subject chips sit *above* that stretched link (z-index), so clicking a
 * chip opens /learn/{levelId}/{subjectId} directly without navigating
 * through the level overview first.
 *
 * The hero band at the top of each card shows either a PNG illustration
 * (drop files at /public/images/levels/{file}, see
 * docs/LEVEL_CARD_IMAGE_PROMPTS.md) or a themed SVG fallback so the card
 * always reads as a finished, visual-first tile — never a plain text box.
 */

const subjectIcons: Record<string, LucideIcon> = {
  mathematics: Calculator,
  english: BookOpen,
};

const stageTitle: Record<'primary' | 'secondary', string> = {
  primary: 'Primary school',
  secondary: 'Secondary school',
};

const stageSubtitle: Record<'primary' | 'secondary', string> = {
  primary: 'AEIS admission levels P2 to P5',
  secondary: 'AEIS admission levels Sec 1 to Sec 3',
};

export default function LevelsCatalogue() {
  const grouped = levelsByStage();

  return (
    <section id="catalogue" aria-labelledby="catalogue-title" className="section bg-mist">
      <div className="container-page">
        <SectionHeadingHome
          id="catalogue-title"
          align="center"
          eyebrow="Our Catalogue"
          title="Browse by AEIS admission level"
          description="Pick the level your child is preparing for — each level opens its own set of subject modules. Levels are labelled honestly as Available, Coming soon or Planned."
        />

        <div className="mt-14 space-y-14">
          {grouped.map(({ stage, items }) => (
            <div key={stage}>
              <StageHeader stage={stage} count={items.length} />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((level, i) => (
                  <LevelCatalogueCard key={level.id} level={level} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Honest scope note */}
        <Reveal className="mx-auto mt-14 max-w-3xl">
          <div className="rounded-2xl border border-line bg-white p-5 text-[13px] leading-relaxed text-muted">
            <strong className="text-ink">Grade and target are separate.</strong>{' '}
            The level on a module describes the learning content, not an admission guarantee.
            The AEIS Primary admissions test assesses the level immediately below the one being
            applied for — confirm the right level with official{' '}
            <a href="https://www.moe.gov.sg" target="_blank" rel="noopener noreferrer" className="text-royal underline">MOE</a>{' '}and{' '}
            <a href="https://www.seab.gov.sg" target="_blank" rel="noopener noreferrer" className="text-royal underline">SEAB</a>{' '}guidance.
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ====================================================================== */

function StageHeader({ stage, count }: { stage: 'primary' | 'secondary'; count: number }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="h-10 w-1.5 rounded-full"
          style={{ backgroundColor: stage === 'primary' ? '#ff7fa3' : '#8a6bff' }}
        />
        <div>
          <h3 className="text-xl font-extrabold text-ink">{stageTitle[stage]}</h3>
          <p className="text-sm text-muted">{stageSubtitle[stage]}</p>
        </div>
      </div>
      <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-muted shadow-sm">
        {count} levels
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------------- */

function LevelCatalogueCard({ level, index }: { level: LearningLevel; index: number }) {
  const subjects = getSubjectsForLevel(level.id);
  const available = level.availability === 'available';
  const vis = getLevelVisual(level.id);

  const openHref = `/learn/${level.id}`;
  const openLabel = `Open ${level.label}`;

  return (
    <Reveal delay={index * 0.06} className="h-full">
      <article
        className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift focus-within:-translate-y-1.5 focus-within:shadow-lift motion-reduce:hover:translate-y-0"
      >
        {/* Stretched link — whole card is clickable. z-10 puts it above the hero
            band and body; the subject chips below use z-20 so they stay clickable. */}
        <Link
          href={openHref}
          aria-label={openLabel}
          className="absolute inset-0 z-10 rounded-[1.75rem] focus:outline-none"
        >
          <span className="sr-only">{openLabel}</span>
        </Link>

        {/* ---------------- Hero band ---------------- */}
        <div
          className="relative aspect-[5/3] w-full overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${vis.from} 0%, ${vis.to} 100%)` }}
        >
          {/* Soft decorative blobs */}
          <span
            aria-hidden
            className="absolute -left-10 -top-10 size-40 rounded-full bg-white/25 blur-2xl motion-safe:animate-glow"
          />
          <span
            aria-hidden
            className="absolute -bottom-8 -right-6 size-32 rounded-full bg-white/20 blur-2xl"
          />

          {/* Illustration — prefers the user-supplied PNG, falls back to a themed SVG */}
          <div className="absolute inset-0">
            <ImageWithSvgFallback
              src={vis.image}
              alt={vis.sceneCaption}
              fallbackScene={vis.scene}
            />
          </div>

          {/* Code sticker (top-left) */}
          <div className="absolute left-4 top-4 z-[1] flex items-center gap-2">
            <span
              className="grid size-12 -rotate-6 place-items-center rounded-2xl text-base font-extrabold text-white shadow-lift ring-2 ring-white/70"
              style={{ backgroundColor: vis.sticker }}
              aria-hidden
            >
              {level.code}
            </span>
          </div>

          {/* Availability pill (top-right) */}
          <div className="absolute right-4 top-4 z-[1]">
            <AvailabilityBadge
              availability={level.availability}
              className="shadow-[0_4px_12px_-4px_rgb(14_18_64_/_0.35)] ring-1 ring-white/70"
            />
          </div>

          {/* Bottom scalloped edge — soft white wave into the card body */}
          <svg
            aria-hidden
            className="absolute inset-x-0 bottom-0 w-full"
            viewBox="0 0 400 24"
            preserveAspectRatio="none"
          >
            <path d="M0 24 L0 12 Q100 0 200 12 T400 12 L400 24 Z" fill="white" />
          </svg>
        </div>

        {/* ---------------- Body ---------------- */}
        <div className="flex flex-1 flex-col gap-4 p-5">
          {/* Title + short line */}
          <div>
            <h4 className="text-[20px] font-extrabold tracking-tight text-ink">{level.label}</h4>
            <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-muted">
              {level.description}
            </p>
          </div>

          {/* Subject chips — clickable, sit ABOVE the stretched link */}
          <ul className="flex flex-col gap-2">
            {subjects.map((subject) => (
              <li key={subject.id} className="relative z-20">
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

          {/* Spacer so the CTA sits at the bottom */}
          <div className="flex-1" />

          {/* Visible CTA — mirrors the stretched link but indicates affordance */}
          <div
            aria-hidden
            className={`pointer-events-none inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
              available
                ? 'bg-royal text-white shadow-[0_10px_24px_-10px_rgb(106_60_240/0.6)] group-hover:bg-royal-dark'
                : 'border border-line text-muted group-hover:border-royal/50 group-hover:text-royal'
            }`}
          >
            {available ? (
              <>
                Open {level.code}
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </>
            ) : (
              <>
                <Lock size={13} />
                {level.availability === 'planned' ? 'Planned' : 'Coming soon'}
              </>
            )}
          </div>
        </div>

        {/* Hover ring — subtle brand glow on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-0 ring-royal/0 transition duration-300 group-hover:ring-2 group-hover:ring-royal/30 group-focus-within:ring-2 group-focus-within:ring-royal/40"
        />
      </article>
    </Reveal>
  );
}

/* ---------------------------------------------------------------------- */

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

  const body = (
    <div
      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors ${
        launchable
          ? 'border-line bg-white hover:border-royal/60 hover:bg-mist'
          : 'border-line/70 bg-mist/70 text-muted'
      }`}
      style={launchable ? { borderColor: `${subject.color}40` } : undefined}
    >
      <span
        className="grid size-7 shrink-0 place-items-center rounded-lg text-white"
        style={{ backgroundColor: launchable ? subject.color : '#8a85a3' }}
      >
        <Icon aria-hidden size={14} />
      </span>
      <span className="flex-1 text-[13px] font-semibold text-ink">{subject.label}</span>
      <span className="text-[11px] font-semibold tabular-nums text-muted">
        {availableCount} / {moduleCount}
      </span>
    </div>
  );

  if (!launchable) return body;

  return (
    <Link
      href={`/learn/${level.id}/${subject.id}`}
      aria-label={`${subject.label} for ${level.label}`}
      className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal/60"
    >
      {body}
    </Link>
  );
}

/* ---------------------------------------------------------------------- */

/**
 * Renders the PNG hero image when it is present, otherwise the themed SVG.
 * We cannot easily probe the filesystem from a client component, so we try
 * the Image first and let `onError` reveal the SVG fallback underneath.
 */
function ImageWithSvgFallback({
  src, alt, fallbackScene,
}: {
  src?: string;
  alt: string;
  fallbackScene: 'rocket' | 'books' | 'atoms' | 'paint' | 'compass' | 'lab' | 'scroll';
}) {
  return (
    <div className="relative size-full">
      {/* Fallback sits underneath — always rendered */}
      <LevelHeroScene scene={fallbackScene} className="absolute inset-0 size-full" />
      {/* Real image on top. If the file is missing, the underlying SVG shows. */}
      {src && (
        // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
        <img
          src={src}
          /* Decorative: card's stretched link already carries the aria-label,
             and the SVG fallback is aria-hidden. Empty alt stops browsers
             from showing the file-path text when the PNG is missing. */
          alt=""
          aria-hidden
          data-caption={alt}
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500"
          onLoad={(e) => {
            (e.currentTarget as HTMLImageElement).style.opacity = '1';
          }}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
      )}
    </div>
  );
}

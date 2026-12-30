'use client';

import { useEffect, useRef } from 'react';
import SectionHeadingHome from '@/components/ui/SectionHeadingHome';
import { journeySteps } from '@/data/programme';

/**
 * The learning journey as a drawn flow: the connecting path grows with scroll,
 * each node lights as the line reaches it, and a dot travels the path.
 * Text sits below the path band so no stroke can cross a word.
 */
export default function LearningJourney() {
  const section = useRef<HTMLElement>(null);
  const desktopPath = useRef<SVGPathElement>(null);
  const mobilePath = useRef<SVGPathElement>(null);
  const dotDesktop = useRef<SVGCircleElement>(null);
  const dotMobile = useRef<SVGCircleElement>(null);
  const nodes = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const host = section.current;
    const paths = [desktopPath.current, mobilePath.current].filter(Boolean) as SVGPathElement[];
    if (!host || paths.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lengths = new Map<SVGPathElement, number>();
    const sync = () => {
      for (const path of paths) {
        const length = path.getTotalLength();
        lengths.set(path, length);
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = reduced.matches ? '0' : `${length}`;
      }
    };
    sync();

    let frame = 0;
    const draw = () => {
      frame = 0;
      const rect = host.getBoundingClientRect();
      const raw = (window.innerHeight * 0.78 - rect.top) / (rect.height * 0.92);
      const progress = reduced.matches ? 1 : Math.min(1, Math.max(0, raw));

      for (const path of paths) {
        const length = lengths.get(path) ?? 0;
        path.style.strokeDashoffset = `${length * (1 - progress)}`;
      }

      const active = progress * (journeySteps.length - 1) + 0.35;
      nodes.current.forEach((node, index) => {
        if (!node) return;
        node.dataset.lit = index <= active ? 'true' : 'false';
      });

      const dots: [SVGCircleElement | null, SVGPathElement | null][] = [
        [dotDesktop.current, desktopPath.current],
        [dotMobile.current, mobilePath.current],
      ];
      for (const [dot, path] of dots) {
        if (!dot || !path) continue;
        const length = lengths.get(path) ?? 0;
        const point = path.getPointAtLength(length * progress);
        dot.setAttribute('cx', `${point.x}`);
        dot.setAttribute('cy', `${point.y}`);
        dot.style.opacity = progress > 0.02 && progress < 0.995 ? '1' : '0';
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reduced.addEventListener('change', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reduced.removeEventListener('change', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={section}
      id="journey"
      aria-labelledby="journey-title"
      className="on-dark chapter-dark section relative isolate overflow-hidden"
    >
      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeadingHome
              id="journey-title"
              tone="dark"
              eyebrow="How it works"
              title="A Structured Learning Journey"
              className="[&>h2]:max-w-[16ch]"
            />
          </div>
          <div className="body text-white/65 lg:col-span-5 lg:pt-3">
            A clear, step-by-step pathway so students and parents always know what to focus on next.
          </div>
        </div>

        <div className="relative mt-16">
          {/* Desktop path: a shallow wave through the five node centres. */}
          <svg
            aria-hidden
            viewBox="0 0 1000 48"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-12 w-full lg:block"
          >
            <path
              d="M 60 24 C 160 24 200 14 300 14 C 400 14 420 34 500 34 C 580 34 600 14 700 14 C 800 14 840 24 940 24"
              fill="none"
              stroke="#6a3cf0"
              strokeOpacity="0.28"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={desktopPath}
              d="M 60 24 C 160 24 200 14 300 14 C 400 14 420 34 500 34 C 580 34 600 14 700 14 C 800 14 840 24 940 24"
              fill="none"
              stroke="#c9b8ff"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle ref={dotDesktop} r="4.5" fill="#ece6ff" cx="60" cy="24" style={{ opacity: 0 }} />
          </svg>

          {/* Mobile path: the same flow, vertical. */}
          <svg
            aria-hidden
            viewBox="0 0 48 500"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 top-0 h-full w-12 lg:hidden"
          >
            <path
              d="M 24 10 C 24 70 14 90 14 140 C 14 190 34 210 34 260 C 34 310 14 330 14 380 C 14 430 24 440 24 490"
              fill="none"
              stroke="#6a3cf0"
              strokeOpacity="0.3"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={mobilePath}
              d="M 24 10 C 24 70 14 90 14 140 C 14 190 34 210 34 260 C 34 310 14 330 14 380 C 14 430 24 440 24 490"
              fill="none"
              stroke="#c9b8ff"
              strokeWidth="2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle ref={dotMobile} r="4" fill="#ece6ff" cx="24" cy="10" style={{ opacity: 0 }} />
          </svg>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {journeySteps.map(({ icon: Icon, title, description }, i) => (
              <li
                key={title}
                ref={(el) => {
                  nodes.current[i] = el;
                }}
                data-lit="false"
                className="group/node relative pl-20 lg:pl-0"
              >
                <div className="absolute left-0 top-0 lg:static">
                  <span className="relative grid size-12 place-items-center rounded-full border border-white/20 bg-[#150a3c] text-lavender/60 transition-colors duration-500 group-data-[lit=true]/node:border-lavender/70 group-data-[lit=true]/node:bg-royal group-data-[lit=true]/node:text-white">
                    <Icon aria-hidden size={19} strokeWidth={1.8} />
                  </span>
                </div>
                <p className="mt-0 text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/40 transition-colors duration-500 group-data-[lit=true]/node:text-lavender lg:mt-5">
                  Step {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-2 text-[17px] font-bold leading-snug text-white">{title}</h3>
                <p className="mt-2 max-w-[26ch] text-[14px] leading-relaxed text-white/60">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

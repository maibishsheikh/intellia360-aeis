'use client';

import { useEffect, useRef } from 'react';
import Reveal from '@/components/ui/Reveal';
import SectionHeadingHome from '@/components/ui/SectionHeadingHome';
import { features } from '@/data/programme';

/**
 * Why Intellia360 — the six points as a zig-zag flow. The connector is measured
 * from the real icon positions, so it lands on the tiles at any width, and it
 * draws itself with scroll. Text sits away from the gutter, so no stroke can
 * cross a word.
 */
export default function WhyChooseUs() {
  const flow = useRef<HTMLUListElement>(null);
  const path = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const tiles = useRef<(HTMLSpanElement | null)[]>([]);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const drawn = useRef(0);

  useEffect(() => {
    const host = flow.current;
    const line = path.current;
    const mask = reveal.current;
    if (!host || !line || !mask) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let length = 0;

    const build = () => {
      const box = host.getBoundingClientRect();
      const points = tiles.current.map((tile) => {
        if (!tile) return null;
        const r = tile.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      }).filter(Boolean) as { x: number; y: number }[];

      if (points.length < 2) return;
      let d = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i += 1) {
        const a = points[i - 1];
        const b = points[i];
        const midY = (a.y + b.y) / 2;
        d += ` C ${a.x} ${midY} ${b.x} ${midY} ${b.x} ${b.y}`;
      }
      line.setAttribute('d', d);
      mask.setAttribute('d', d);
      length = line.getTotalLength();
      mask.style.strokeDasharray = `${length}`;
      mask.style.strokeDashoffset = reduced.matches ? '0' : `${length}`;
    };

    build();

    let frame = 0;
    const draw = () => {
      frame = 0;
      const rect = host.getBoundingClientRect();
      const raw = (window.innerHeight * 0.8 - rect.top) / (rect.height * 0.85);
      drawn.current = reduced.matches ? 1 : Math.min(1, Math.max(0, raw));

      mask.style.strokeDashoffset = `${length * (1 - drawn.current)}`;

      const reach = drawn.current * (features.length - 1) + 0.25;
      items.current.forEach((item, index) => {
        if (!item) return;
        item.dataset.lit = index <= reach ? 'true' : 'false';
      });

      const marker = dot.current;
      if (marker && line && length) {
        const point = line.getPointAtLength(length * drawn.current);
        marker.setAttribute('cx', `${point.x}`);
        marker.setAttribute('cy', `${point.y}`);
        marker.style.opacity = drawn.current > 0.02 && drawn.current < 0.99 ? '1' : '0';
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const onResize = () => {
      build();
      draw();
    };

    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    reduced.addEventListener('change', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      reduced.removeEventListener('change', onResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="about" aria-labelledby="about-title" className="chapter-white section">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeadingHome
              id="about-title"
              eyebrow="Why Intellia360"
              title="What Makes Intellia360 Different?"
              className="[&>h2]:max-w-[15ch]"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-3">
            <Reveal delay={0.1} className="body text-muted">
              A considered learning approach that puts understanding, structure and steady progress at the centre of
              AEIS preparation.
            </Reveal>
          </div>
        </div>

        <div className="relative mt-16">
          <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <mask id="why-flow-reveal" maskUnits="userSpaceOnUse">
                <path
                  ref={reveal}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="14"
                  strokeLinecap="round"
                  d=""
                />
              </mask>
            </defs>
            {/* The trail: round dots, revealed progressively by the mask above. */}
            <path
              ref={path}
              fill="none"
              stroke="#6a3cf0"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="0 16"
              mask="url(#why-flow-reveal)"
              d=""
            />
            <circle ref={dot} r="4.5" fill="#5228d6" stroke="#ffffff" strokeWidth="1.5" style={{ opacity: 0 }} />
          </svg>

          <ul ref={flow} className="relative grid gap-y-9 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-12">
            {features.map(({ icon: Icon, title, description }, i) => {
              const lead = i === 0;
              const left = i % 2 === 0;
              return (
                <li
                  key={title}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  data-lit="false"
                  style={{ gridRow: i + 1 }}
                  className={`group/node flex items-start gap-5 ${
                    left
                      ? 'lg:col-start-1 lg:flex-row-reverse lg:text-right'
                      : 'lg:col-start-2 lg:flex-row'
                  }`}
                >
                  <span
                    ref={(el) => {
                      tiles.current[i] = el;
                    }}
                    className={`grid shrink-0 place-items-center rounded-xl border border-line bg-mist text-royal transition-all duration-500 group-data-[lit=true]/node:-translate-y-1 group-data-[lit=true]/node:border-royal/40 group-data-[lit=true]/node:bg-royal group-data-[lit=true]/node:text-white ${
                      lead ? 'size-12' : 'size-11'
                    }`}
                  >
                    <Icon aria-hidden size={lead ? 21 : 18} strokeWidth={1.7} />
                  </span>

                  <div className={`min-w-0 ${lead ? 'lg:pr-2' : ''}`}>
                    <span aria-hidden className="index-mark block">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3
                      className={`mt-2 font-bold leading-snug text-ink transition-colors duration-500 ${
                        lead ? 'text-[19px]' : 'text-[16.5px]'
                      }`}
                    >
                      {title}
                    </h3>
                    <p className="body mt-2 max-w-[34ch] text-[14.5px] text-muted">{description}</p>
                    <span
                      aria-hidden
                      className="mt-4 block h-px w-full max-w-[22rem] bg-line transition-colors duration-500 group-data-[lit=true]/node:bg-royal/35"
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

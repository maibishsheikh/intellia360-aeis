import { ArrowRight, Check, Lightbulb } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeadingHome from '@/components/ui/SectionHeadingHome';
import PhotoReveal from '@/components/ui/PhotoReveal';
import Image from 'next/image';
import { introPillars } from '@/data/programme';
import studyImage from '../../../public/images/student-studying.jpg';

export default function Introduction() {
  return (
    <section id="programme" aria-labelledby="programme-title" className="chapter-white section relative overflow-hidden">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* The programme photograph, with the concept note as a small chip. */}
        <Reveal className="relative order-2 lg:order-1 lg:col-span-6">
          <PhotoReveal className="relative aspect-[4/3.4] overflow-hidden rounded-[1.25rem]" delay={0}>
          <div className="relative h-full w-full">
            <Image
              src={studyImage}
              alt="Primary school student writing in a notebook at a desk with books"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-[55%_center]"
            />
          </div>
          </PhotoReveal>
          <div className="absolute bottom-2 left-2 flex items-center gap-3 rounded-xl border border-line bg-white/85 px-4 py-3 shadow-card backdrop-blur-md sm:left-4">
            <span className="grid size-9 place-items-center rounded-lg bg-linear-to-br from-royal to-deep text-white">
              <Lightbulb aria-hidden size={17} />
            </span>
            <span className="text-[13.5px] font-bold leading-tight text-ink">
              Concept-based learning
              <span className="mt-0.5 block text-[11.5px] font-medium text-muted">Understanding before memorising</span>
            </span>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <SectionHeadingHome
            id="programme-title"
            eyebrow="The Programme"
            title="Prepare Smarter. Build Stronger Foundations."
            className="[&>h2]:max-w-[15ch]"
          />

          <Reveal delay={0.08} className="body mt-6 text-muted">
            <p>
              Preparing for AEIS is more than practising examination questions. It is about understanding concepts,
              developing language proficiency, applying mathematical reasoning and learning to solve problems
              independently.
            </p>
            <p className="mt-4">
              At Intellia360, we combine concept-based learning, structured practice and personalised academic support
              to help students prepare with clarity and confidence.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="mt-9 grid gap-x-6 gap-y-0 border-t border-line sm:grid-cols-2">
              {introPillars.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-center gap-3 border-b border-line py-3.5 text-[15px] font-semibold text-ink"
                >
                  <Check aria-hidden size={15} strokeWidth={3} className="shrink-0 text-royal" />
                  {pillar}
                </li>
              ))}
            </ul>
            <a
              href="#catalogue"
              className="group mt-8 inline-flex items-center gap-2 max-sm:min-h-11 text-[15px] font-semibold text-royal hover:text-royal-dark"
            >
              See the curriculum
              <ArrowRight aria-hidden size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import { CheckCircle2, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeadingHome from '@/components/ui/SectionHeadingHome';
import PhotoReveal from '@/components/ui/PhotoReveal';
import { parentHighlights } from '@/data/programme';
import graduatePortrait from '../../../public/images/graduate-portrait.jpg';

export default function ParentBenefits() {
  return (
    <section id="parents" aria-labelledby="parents-title" className="chapter-white section overflow-hidden">
      <div className="container-page grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <PhotoReveal className="relative aspect-[4/4.6] overflow-hidden rounded-[1.25rem] sm:aspect-[4/3.9]" delay={0.1}>
          <div className="relative h-full w-full">
            <Image
              src={graduatePortrait}
              alt="Confident student smiling in a graduation cap"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-[62%_center]"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#1a0947]/75 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2 sm:inset-x-6 sm:bottom-6">
              {['Understanding', 'Confidence', 'Progress'].map((word) => (
                <span
                  key={word}
                  className="rounded-md border border-white/25 bg-white/10 px-3 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur-md"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
          </PhotoReveal>
        </Reveal>

        <div className="lg:col-span-6">
          <SectionHeadingHome
            id="parents-title"
            eyebrow="Why parents choose Intellia360"
            title="A Learning Experience Built Around Understanding, Confidence and Progress."
            className="[&>h2]:max-w-[18ch]"
          />

          <Reveal delay={0.1} className="body mt-6 text-muted">
            <p>
              At Intellia360, we believe that every child can develop stronger academic skills with the right learning
              approach.
            </p>
            <p className="mt-4">
              Our concept-based methodology combines mathematics, technology and interactive learning to make
              preparation more meaningful and engaging.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-9 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-ink">
              <Sparkles aria-hidden size={15} className="text-royal" /> We help students
            </p>
            <ul className="mt-3 border-t border-line">
              {parentHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3.5 border-b border-line py-3.5 text-[15px] font-semibold text-ink"
                >
                  <CheckCircle2 aria-hidden size={18} className="shrink-0 text-royal" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

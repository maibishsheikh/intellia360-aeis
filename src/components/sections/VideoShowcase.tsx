import Reveal from '@/components/ui/Reveal';
import SectionHeadingHome from '@/components/ui/SectionHeadingHome';

export default function VideoShowcase() {
  return (
    <section aria-labelledby="video-showcase-title" className="chapter-white section relative">
      <div className="container-page">
        {/* Asymmetric masthead: heading holds the left, the description sits in a
            narrow right column so the two never read as a centred template block. */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeadingHome
              id="video-showcase-title"
              index="02"
              eyebrow="Introduction"
              title="Discover the Intellia360 AEIS Learning Experience"
              className="[&>h2]:max-w-[17ch]"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <Reveal delay={0.1} className="body text-muted">
              See how our structured lessons, guided practice, and personalised support help students build
              confidence for the AEIS admissions exercise.
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15} className="mt-12">
          <div className="rule-h" />
          <div className="mt-8 overflow-hidden rounded-[1.25rem] bg-[#0e1240] ring-1 ring-line">
            <video
              controls
              preload="metadata"
              playsInline
              className="h-auto w-full block"
              aria-label="Intellia360 AEIS Learning Experience introduction video"
            >
              <source src="/videos/aeis-introduction.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

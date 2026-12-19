import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

export default function VideoShowcase() {
  return (
    <section aria-labelledby="video-showcase-title" className="section bg-white">
      <div className="container-page">
        <SectionHeading
          id="video-showcase-title"
          eyebrow="Introduction"
          align="center"
          title="Discover the Intellia360 AEIS Learning Experience"
          description="See how our structured lessons, guided practice, and personalised support help students build confidence for the AEIS admissions exercise."
        />

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <div className="overflow-hidden rounded-[2rem] bg-black shadow-lift">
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

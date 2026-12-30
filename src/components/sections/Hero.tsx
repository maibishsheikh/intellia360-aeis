'use client';

import Image from 'next/image';
import PhotoReveal from '@/components/ui/PhotoReveal';
import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, School, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import Tilt3D from '@/components/ui/Tilt3D';
import DepthStage from '@/components/three/DepthStage';
import KineticHeadline from '@/components/motion/KineticHeadline';
import MagneticButton from '@/components/motion/MagneticButton';
import heroImage from '../../../public/images/hero-graduate.jpg';

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="on-dark bg-hero grain relative isolate overflow-hidden text-white"
    >
      {/* Ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/3 top-1/4 size-[38rem] -translate-x-1/2 rounded-full bg-[#b294ff]/25 blur-[120px] motion-safe:animate-glow" />
        <div className="absolute -right-24 top-1/3 size-[30rem] rounded-full bg-[#4863ff]/25 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-[#120a33] via-[#1a0947]/60 to-transparent" />
      </div>

      <DepthStage variant="hero" className="depth-stage-fade absolute inset-0 -z-10" />

      {/* The photograph bleeds off the right edge and dissolves into the background. */}
      <PhotoReveal className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] lg:block" delay={0.1}>
        <div
          className="relative h-full w-full"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.2) 22%, #000 58%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.2) 22%, #000 58%)',
          }}
        >
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            placeholder="blur"
            sizes="48vw"
            className="object-cover object-[56%_20%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#160a3f] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-linear-to-r from-[#1a0947]/80 via-transparent to-transparent" />
        </div>
      </PhotoReveal>

      <div className="container-page relative z-10 pt-28 sm:pt-32 lg:pt-40">
        <div className="grid grid-cols-1 items-end gap-y-14 pb-16 lg:grid-cols-12 lg:gap-x-10 lg:pb-24">
          {/* ---------- editorial column ---------- */}
          <div className="lg:col-span-6 xl:col-span-5">
            <motion.p
              {...rise(0.05)}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.07] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/85 backdrop-blur-md"
            >
              <Sparkles aria-hidden size={13} className="text-lavender" />
              AEIS Exam Preparation Programme
            </motion.p>

            <h1 id="hero-title" className="mt-8">
              <span className="display block text-white">
                <KineticHeadline text="Future Focus" delay={0.12} trigger="mount" />
              </span>
              <span className="display block text-white" />
            </h1>

            <motion.div {...rise(0.45)} className="mt-9 flex items-start gap-5">
              <span aria-hidden className="mt-2 h-16 w-px shrink-0 bg-linear-to-b from-lavender/80 to-transparent" />
              <div>
                <p className="h3 max-w-md text-balance text-white">
                  Your Child&apos;s Journey to Singapore Schools Starts Here.
                </p>
                <p className="body mt-4 max-w-md text-white/70">
                  Build stronger academic foundations, sharpen problem-solving skills and prepare with confidence for
                  Singapore&apos;s AEIS admissions exercise.
                </p>
              </div>
            </motion.div>

            <motion.div {...rise(0.55)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagneticButton>
                <Button href="#contact" intent="demo" variant="light">
                  Book a Free Demo
                </Button>
              </MagneticButton>
              <Button href="#contact" intent="counsellor" variant="outline-light" showArrow={false}>
                Talk to an AEIS Counsellor
              </Button>
            </motion.div>

            <motion.div {...rise(0.65)} className="mt-12 max-w-md border-t border-white/15 pt-6">
              <p className="body text-sm text-white/60">
                Structured AEIS preparation designed to help international students develop academic confidence and
                achieve their learning goals.
              </p>
              <a href="#programme" className="group mt-5 inline-flex items-center gap-3 max-sm:min-h-11 text-sm font-semibold text-white">
                <span className="relative">
                  Explore Programme
                  <span aria-hidden className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-lavender transition-transform duration-300 group-hover:scale-x-100" />
                </span>
                <span className="grid size-8 place-items-center rounded-full border border-white/25 transition group-hover:border-white/60 group-hover:bg-white/10">
                  <ArrowRight aria-hidden size={14} />
                </span>
              </a>
            </motion.div>
          </div>

          {/* ---------- photograph on small screens ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease }}
            className="relative mx-auto w-full max-w-sm lg:hidden"
          >
            {/* Soft light behind her so the photograph sits on the gradient, not in a box. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-4 inset-y-8 -z-10 rounded-full bg-[#b294ff]/25 blur-[70px]"
            />
            {/* Feathered on every edge: no border, no corner radius, no rectangle. */}
            <div
              className="relative aspect-[4/5] w-full"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 87%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%), linear-gradient(to bottom, #000 0%, #000 87%, transparent 100%)',
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in',
              }}
            >
              <Image
                src={heroImage}
                alt="Smiling student in a graduation cap and gown holding up a rolled diploma"
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 640px) 384px, 90vw"
                className="object-cover object-[58%_22%]"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#160a3f]/55 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* ---------- programme card ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease }}
            className="lg:col-span-6 lg:justify-self-end lg:self-end xl:col-span-4 xl:col-start-9"
          >
            <Tilt3D max={6} className="w-full max-w-sm">
              <motion.aside
                aria-label="Programme levels"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
                className="card-glass relative overflow-hidden p-6 text-white sm:p-7"
              >
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/40 to-transparent" />
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-lavender">Programme levels</p>
                <h2 className="h3 mt-3 uppercase">
                  Primary &amp; Secondary
                  <br />
                  AEIS Preparation
                </h2>
                <ul className="mt-6 space-y-2">
                  <li className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] px-3.5 py-3">
                    <span className="grid size-8 place-items-center rounded-md bg-white/10 text-lavender">
                      <School aria-hidden size={16} />
                    </span>
                    <span className="text-sm font-semibold">Primary 2 &ndash; Primary 5</span>
                  </li>
                  <li className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] px-3.5 py-3">
                    <span className="grid size-8 place-items-center rounded-md bg-white/10 text-lavender">
                      <GraduationCap aria-hidden size={16} />
                    </span>
                    <span className="text-sm font-semibold">Secondary 1 &ndash; Secondary 3</span>
                  </li>
                </ul>
                <p className="mt-5 border-t border-white/[0.12] pt-4 text-[13px] leading-relaxed text-white/60">
                  Personalised academic preparation for your child&apos;s next learning journey.
                </p>
              </motion.aside>
            </Tilt3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CursorRing from '@/components/motion/CursorRing';
import ScrollProgress from '@/components/motion/ScrollProgress';
import IntroLoader from '@/components/motion/IntroLoader';
import Hero from '@/components/sections/Hero';
import VideoShowcase from '@/components/sections/VideoShowcase';
import Introduction from '@/components/sections/Introduction';
import WhatIsAEIS from '@/components/sections/WhatIsAEIS';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import LevelsCatalogue from '@/components/sections/LevelsCatalogue';
import LearningJourney from '@/components/sections/LearningJourney';
import TargetStudents from '@/components/sections/TargetStudents';
import ParentBenefits from '@/components/sections/ParentBenefits';
import FAQ from '@/components/sections/FAQ';
import FinalCTA from '@/components/sections/FinalCTA';

const SITE = 'https://intellia360-aeis.surge.sh';
const OG_TITLE = 'Intellia360 | AEIS Exam Preparation Programme';
const OG_DESCRIPTION =
  'Structured AEIS preparation for international students seeking entry into Singapore government schools. Concept-first lessons, guided practice and personalised support for Primary 2 to 5 and Secondary 1 to 3.';

export const metadata: Metadata = {
  title: OG_TITLE,
  description: OG_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: `${SITE}/`,
    siteName: 'Intellia360',
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    locale: 'en_SG',
    images: [
      {
        url: `${SITE}/images/og-aeis.png`,
        width: 1200,
        height: 630,
        alt: 'Intellia360 AEIS preparation: Future Focus',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [`${SITE}/images/og-aeis.png`],
  },
};

export default function Home() {
  return (
    <>
      <IntroLoader />
      <CursorRing />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <VideoShowcase />
        <Introduction />
        <WhatIsAEIS />
        <WhyChooseUs />
        <LevelsCatalogue />
        <LearningJourney />
        <TargetStudents />
        <ParentBenefits />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

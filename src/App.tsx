import { Suspense, lazy, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TimezonePain } from './components/TimezonePain';

const Services = lazy(() => import('./components/Services'));
const Process = lazy(() => import('./components/Process'));
const Proof = lazy(() => import('./components/Proof'));
const Pricing = lazy(() => import('./components/Pricing'));
const Faq = lazy(() => import('./components/Faq'));
const FinalCta = lazy(() => import('./components/FinalCta'));
const Footer = lazy(() => import('./components/Footer'));

function SectionFallback() {
  return <div className="min-h-[420px] bg-black" aria-hidden="true" />;
}

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <main id="main-content">
          <Hero />
          <TimezonePain />
          <Suspense fallback={<SectionFallback />}>
            <Services />
            <Process />
            <Proof />
            <Pricing onSelectPlan={setSelectedPlan} />
            <Faq />
            <FinalCta
              selectedPlan={selectedPlan}
              onClearPlan={() => setSelectedPlan(null)}
            />
          </Suspense>
        </main>
        <Suspense fallback={<div className="h-40 bg-black" aria-hidden="true" />}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

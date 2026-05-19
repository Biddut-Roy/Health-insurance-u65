'use client';

import { useState, useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import TrustBadges from '@/components/TrustBadges';
import BenefitsSection from '@/components/BenefitsSection';
import CoverageComparison from '@/components/CoverageComparison';
import QualificationChecklist from '@/components/QualificationChecklist';
import FAQSection from '@/components/FAQSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CountdownUrgency from '@/components/CountdownUrgency';
import CTASection from '@/components/CTASection';
import LeadQualificationPopup from '@/components/LeadQualificationPopup';
import ExitIntentPopup from '@/components/ExitIntentPopup';

export default function HomePage() {
  const [qualPopupOpen, setQualPopupOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQualPopupOpen(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <HeroSection />
      <TrustBadges />

      <BenefitsSection />

      <CTASection
        variant="accent"
        title="Get Covered in 24 Hours"
        subtitle="Call now and speak with a licensed agent. No obligation, no pressure — just honest advice."
      />

      <CoverageComparison />

      <QualificationChecklist />

      <TestimonialsSection />

      <CountdownUrgency />

      <FAQSection />

      <CTASection
        title="Ready to Get Covered?"
        subtitle="Plans starting at $99/month. Call today for your free, no-obligation quote."
      />

      <LeadQualificationPopup
        isOpen={qualPopupOpen}
        onClose={() => setQualPopupOpen(false)}
      />

      <ExitIntentPopup />
    </>
  );
}

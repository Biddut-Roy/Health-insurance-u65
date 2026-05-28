'use client';

import HeroSection from '@/components/HeroSection';
import TrustBadges from '@/components/TrustBadges';
import BenefitsSection from '@/components/BenefitsSection';
import CoverageComparison from '@/components/CoverageComparison';
import QualificationChecklist from '@/components/QualificationChecklist';
import FAQSection from '@/components/FAQSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CountdownUrgency from '@/components/CountdownUrgency';
import CTASection from '@/components/CTASection';
import ExitIntentPopup from '@/components/ExitIntentPopup';

export default function HomePage() {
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

      <ExitIntentPopup />
    </>
  );
}

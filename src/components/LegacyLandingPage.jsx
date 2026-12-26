import { useEffect } from 'react';
import LandingHeader from './LandingHeader.jsx';
import LandingFooter from './LandingFooter.jsx';
import LandingModal from './LandingModal.jsx';
import FeaturesSection from './FeaturesSection.jsx';
import {
  HeroSection,
  IntegrationsSection,
  ConnectedBusinessSection,
  ApproachSection,
  JourneySection,
  ModulesSection,
  SetupSection,
  LocalBusinessSection,
  SecuritySection,
  FounderSection,
  FaqSection,
} from './OverviewSections.jsx';

export default function LegacyLandingPage() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/legacy.js';
    script.async = false;
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, []);

  return (
    <>
      <LandingHeader />
      <main id="view-overview">
        <HeroSection />
        <IntegrationsSection />
        <ConnectedBusinessSection />
        <ApproachSection />
        <JourneySection />
        <ModulesSection />
        <SetupSection />
        <LocalBusinessSection />
        <SecuritySection />
        <FounderSection />
        <FaqSection />
      </main>
      <FeaturesSection />
      <LandingFooter />
      <LandingModal />
    </>
  );
}

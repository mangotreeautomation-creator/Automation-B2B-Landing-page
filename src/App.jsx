import React, { useState, useEffect } from 'react';
import FomoPopup from './components/FomoPopup';
import StickyBar from './components/StickyBar';
import HeroSection from './components/HeroSection';
import RegisteredBar from './components/RegisteredBar';
import FeaturedInSection from './components/FeaturedInSection';
import TransformationProofSection from './components/TransformationProofSection';
import ProblemSolutionSection from './components/ProblemSolutionSection';
import WhoIsItForSection from './components/WhoIsItForSection';
import WorkshopRoadmapSection from './components/WorkshopRoadmapSection';
import ToolkitShowcaseSection from './components/ToolkitShowcaseSection';
import MentorSection from './components/MentorSection';
import FAQSection from './components/FAQSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';
import PolicyPage from './components/PolicyPage';

const POLICY_SLUGS = {
  privacy: 'privacy-policy',
  terms: 'terms-of-service',
  refund: 'cancellation-refund',
  disclaimer: 'earnings-disclaimer',
};

const SLUG_TO_POLICY = {
  'privacy-policy': 'privacy',
  'privacy': 'privacy',
  'terms-of-service': 'terms',
  'terms': 'terms',
  'cancellation-refund': 'refund',
  'refund-policy': 'refund',
  'refund': 'refund',
  'earnings-disclaimer': 'disclaimer',
  'disclaimer': 'disclaimer',
};

function getPolicyFromUrl() {
  const path = window.location.pathname.replace(/^\//, '').toLowerCase();
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  return SLUG_TO_POLICY[path] || SLUG_TO_POLICY[hash] || null;
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState(getPolicyFromUrl);
  const soldOut = false;

  const handleOpen = () => setModalOpen(true);
  const handleClose = () => setModalOpen(false);

  useEffect(() => {
    const handlePopState = () => {
      setActivePolicy(getPolicyFromUrl());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const handleOpenPolicy = (policyKey) => {
    setActivePolicy(policyKey);
    const slug = POLICY_SLUGS[policyKey] || policyKey;
    window.history.pushState(null, '', `/${slug}`);
  };

  const handleSelectPolicy = (policyKey) => {
    setActivePolicy(policyKey);
    const slug = POLICY_SLUGS[policyKey] || policyKey;
    window.history.pushState(null, '', `/${slug}`);
  };

  const handleBackFromPolicy = () => {
    setActivePolicy(null);
    window.history.pushState(null, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#EDEBE4] min-h-screen font-sans text-[#1A1918] selection:bg-[#E9AD29] selection:text-[#152720]">
      
      {activePolicy ? (
        <PolicyPage
          policy={activePolicy}
          onBack={handleBackFromPolicy}
          onSelectPolicy={handleSelectPolicy}
          onOpenRegister={handleOpen}
        />
      ) : (
        <>
          <FomoPopup price={299} onOpenRegister={handleOpen} />
          <StickyBar soldOut={soldOut} onOpenRegister={handleOpen} />

          {/* 1. Executive Hero */}
          <HeroSection soldOut={soldOut} onOpenRegister={handleOpen} />

          {/* 2. Live Cohort Seat Bar */}
          <RegisteredBar />

          {/* 3. Live Workflows Ticker */}
          <FeaturedInSection />

          {/* 4. 3 Real Partner Company Case Studies */}
          <TransformationProofSection />

          {/* 5. 4 Operational Bottlenecks -> AutoPilot Fixes */}
          <ProblemSolutionSection onOpenRegister={handleOpen} />

          {/* 6. Fit vs Skip Comparison Matrix */}
          <WhoIsItForSection onOpenRegister={handleOpen} />

          {/* 7. 3.5-Hour Live Execution Roadmap */}
          <WorkshopRoadmapSection onOpenRegister={handleOpen} />

          {/* 8. Free Implementation Toolkit */}
          <ToolkitShowcaseSection />

          {/* 9. Meet Your Architect (Rohit Singh) */}
          <MentorSection onOpenRegister={handleOpen} />

          {/* 10. Split FAQ Section */}
          <FAQSection />

          {/* 11. Final VIP Pass CTA */}
          <FinalCTASection soldOut={soldOut} onOpenRegister={handleOpen} />

          {/* 12. Brand Footer */}
          <Footer onOpenPolicy={handleOpenPolicy} />
        </>
      )}

      {modalOpen && <RegistrationModal onClose={handleClose} />}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import FomoPopup from './components/FomoPopup';
import StickyBar from './components/StickyBar';
import HeroSection from './components/HeroSection';
import RegisteredBar from './components/RegisteredBar';
import FeaturedInSection from './components/FeaturedInSection';
import ProblemSolutionSection from './components/ProblemSolutionSection';
import NotTechPersonSection from './components/NotTechPersonSection';
import AchievementsSection from './components/AchievementsSection';
import WhoIsItForSection from './components/WhoIsItForSection';
import MentorSection from './components/MentorSection';
import ClientShowcase from './components/ClientShowcase';
import QuotesSection from './components/QuotesSection';
import FAQSection from './components/FAQSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';
import PolicyPage from './components/PolicyPage';
import { captureUtmParams, trackPageEngagement, trackOpenRegistration } from './utils/tracking';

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

  const handleOpen = (source = 'cta_button') => {
    trackOpenRegistration(typeof source === 'string' ? source : 'cta_button');
    setModalOpen(true);
  };
  const handleClose = () => setModalOpen(false);

  useEffect(() => {
    // Capture & persist all UTM/Meta/Ad parameters immediately on arrival
    captureUtmParams();
    trackPageEngagement();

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
          <FomoPopup onOpenRegister={handleOpen} />
          <StickyBar soldOut={soldOut} onOpenRegister={handleOpen} />

          {/* 1. Executive Hero */}
          <HeroSection soldOut={soldOut} onOpenRegister={handleOpen} />

          {/* 2. Live Cohort Seat Bar */}
          <RegisteredBar />

          {/* 3. Live Workflows Ticker */}
          <FeaturedInSection />

          {/* 4. Before vs After: 6 Business Problems Solved */}
          <ProblemSolutionSection onOpenRegister={handleOpen} />

          {/* 5. 1995-2026 Adoption Timeline */}
          <NotTechPersonSection />

          {/* 6. Proven Track Record Of Industry Excellence (Awards) */}
          <AchievementsSection />

          {/* 7. Is This Built For You */}
          <WhoIsItForSection onOpenRegister={handleOpen} />

          {/* 8. Meet Your Architect (Rohit Singh) */}
          <MentorSection onOpenRegister={handleOpen} />

          {/* 9. Our Clients Marquee */}
          <ClientShowcase />

          {/* 10. Global Industry Perspective Quotes */}
          <QuotesSection />

          {/* 11. Frequently Asked Questions */}
          <FAQSection />

          {/* 12. Final VIP Pass CTA */}
          <FinalCTASection soldOut={soldOut} onOpenRegister={handleOpen} />

          {/* 13. Full Brand Footer */}
          <Footer onOpenPolicy={handleOpenPolicy} />
        </>
      )}

      {modalOpen && <RegistrationModal onClose={handleClose} />}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import FomoPopup from './components/FomoPopup';
import StickyBar from './components/StickyBar';
import HeroSection from './components/HeroSection';
import RegisteredBar from './components/RegisteredBar';
import FeaturedInSection from './components/FeaturedInSection';
import ProblemSolutionSection from './components/ProblemSolutionSection';
import QuotesSection from './components/QuotesSection';
import NotTechPersonSection from './components/NotTechPersonSection';
import WhoIsItForSection from './components/WhoIsItForSection';
import MentorSection from './components/MentorSection';
import ClientShowcase from './components/ClientShowcase';
import AchievementsSection from './components/AchievementsSection';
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

  // Sync with browser back/forward buttons & URL changes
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
    <div className="bg-[#EDEBE4] min-h-screen font-sans text-[#1A1918] selection:bg-[#E9AD29] selection:text-black">
      
      {/* If a policy page is selected, display PolicyPage view */}
      {activePolicy ? (
        <PolicyPage
          policy={activePolicy}
          onBack={handleBackFromPolicy}
          onSelectPolicy={handleSelectPolicy}
          onOpenRegister={handleOpen}
        />
      ) : (
        <>
          {/* Floating notifications & sticky bar */}
          <FomoPopup price={299} onOpenRegister={handleOpen} />
          <StickyBar soldOut={soldOut} onOpenRegister={handleOpen} />

          {/* Hero Section */}
          <HeroSection soldOut={soldOut} onOpenRegister={handleOpen} />

          {/* Below Fold content */}
          <div className="below-fold">
            {/* 1. Urgency / Registered Bar */}
            <RegisteredBar />

            {/* 2. Featured In Marquee */}
            <FeaturedInSection />

            {/* 3. 6 Problem-Solution Cards */}
            <ProblemSolutionSection onOpenRegister={handleOpen} />

            {/* 4. Industry Leaders Quotes */}
            <QuotesSection />

            {/* 5. "Not a Tech Person..." Evolution Timeline */}
            <NotTechPersonSection />

            {/* 6. Who is it for */}
            <WhoIsItForSection onOpenRegister={handleOpen} />

            {/* 7. Mentor Section */}
            <MentorSection onOpenRegister={handleOpen} />

            {/* 8. Trusted Clients Marquee */}
            <ClientShowcase />

            {/* 9. Awards & Recognition */}
            <AchievementsSection />

            {/* 10. Frequently Asked Questions */}
            <FAQSection />

            {/* 11. Final CTA */}
            <FinalCTASection soldOut={soldOut} onOpenRegister={handleOpen} />

            {/* 12. Full Brand Footer */}
            <Footer onOpenPolicy={handleOpenPolicy} />
          </div>
        </>
      )}

      {/* Central Registration Modal */}
      {modalOpen && <RegistrationModal onClose={handleClose} />}
    </div>
  );
}

import React, { useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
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

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const soldOut = false;

  const handleOpen = () => setModalOpen(true);
  const handleClose = () => setModalOpen(false);

  return (
    <div className="bg-[#090D16] min-h-screen font-sans text-gray-100 selection:bg-cyan-500 selection:text-black">
      {/* Top Announcement Bar */}
      <AnnouncementBar onOpenRegister={handleOpen} />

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
        <Footer />
      </div>

      {/* Central Registration Modal */}
      {modalOpen && <RegistrationModal onClose={handleClose} />}
    </div>
  );
}

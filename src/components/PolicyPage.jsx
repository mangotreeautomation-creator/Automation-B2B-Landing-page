import React, { useEffect } from 'react';
import { ArrowLeft, Shield, FileText, RefreshCw, AlertTriangle, Mail, Globe, CheckCircle2, Lock } from 'lucide-react';

export default function PolicyPage({ policy = 'privacy', onBack, onSelectPolicy, onOpenRegister }) {
  // Scroll to top on mount or when policy changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [policy]);

  const tabs = [
    { id: 'privacy', label: 'Privacy Policy', icon: Shield },
    { id: 'terms', label: 'Terms of Service', icon: FileText },
    { id: 'refund', label: 'Cancellation & Refund', icon: RefreshCw },
    { id: 'disclaimer', label: 'Earnings Disclaimer', icon: AlertTriangle },
  ];

  return (
    <div className="min-h-screen bg-[#EDEBE4] text-[#1A1918] font-sans">
      
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#1E3A2F] border-b border-[#2D5645] text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 bg-[#152720] hover:bg-[#2D5645] text-white text-xs sm:text-sm font-bold px-3.5 py-2 rounded-xl transition border border-[#2D5645]"
            >
              <ArrowLeft className="w-4 h-4 text-[#E9AD29]" />
              <span>Back to Masterclass</span>
            </button>
            <div className="hidden sm:block h-5 w-[1px] bg-[#2D5645]" />
            <img
              src="/images/autopilot-logo.svg"
              alt="Auto Pilot Business AI"
              className="hidden sm:block h-7 w-auto"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenRegister}
              className="bg-[#E9AD29] hover:bg-[#d89e24] text-black font-extrabold text-xs sm:text-sm px-4 py-2 rounded-xl shadow transition"
            >
              Book Seat @ ₹299
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 pb-4 border-b border-[#DCD7C9]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = policy === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectPolicy(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                  isActive
                    ? 'bg-[#1E3A2F] text-[#E9AD29] shadow-md border border-[#2D5645]'
                    : 'bg-white text-[#4E5652] hover:bg-[#E2DECF] hover:text-[#1A1918] border border-[#DCD7C9]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#E9AD29]' : 'text-[#6B7280]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Policy Document Card */}
        <div className="bg-white rounded-3xl border border-[#DCD7C9] p-6 sm:p-10 shadow-sm leading-relaxed">
          
          {/* PRIVACY POLICY */}
          {policy === 'privacy' && (
            <article className="space-y-8">
              <header className="border-b border-gray-100 pb-6">
                <div className="inline-flex items-center gap-1.5 bg-[#EDEBE4] text-[#1E3A2F] text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  <Shield className="w-3.5 h-3.5 text-[#E9AD29]" />
                  Data Protection &amp; Confidentiality
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-[#1E3A2F] tracking-tight">
                  Privacy Policy
                </h1>
                <p className="text-xs text-[#6B7280] mt-2">
                  Last Updated: November 2026 · Effective for all participants of Auto Pilot Business AI
                </p>
              </header>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">1. Overview &amp; Commitment</h2>
                <p className="text-sm text-[#4E5652]">
                  Welcome to <strong>Auto Pilot Business AI</strong> (operated at <em>autopilotbusinessai.com</em>). We hold the privacy and data security of our business owners, founders, and masterclass participants in the highest regard. This policy outlines how we collect, utilize, and protect your information when registering for our live AI Masterclass or interacting with our services.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">2. Information We Collect</h2>
                <p className="text-sm text-[#4E5652]">
                  To facilitate your masterclass entry and provide accompanying educational resources, we collect:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#4E5652]">
                  <li><strong>Personal Contact Data:</strong> Full Name, WhatsApp phone number, and official email address.</li>
                  <li><strong>Business Profile:</strong> Enterprise name, industry vertical, estimated turnover bracket, and leadership role.</li>
                  <li><strong>Transaction Details:</strong> Payment confirmation ID and invoice metadata. All payments are processed through RBI-approved, PCI-DSS Level-1 certified gateways (e.g., Razorpay, Cashfree). We <strong>never</strong> store your raw debit/credit card numbers or bank passwords.</li>
                  <li><strong>Technical &amp; Analytics Data:</strong> IP address, device type, browser settings, and interaction logs for performance monitoring.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">3. How Your Data Is Utilized</h2>
                <p className="text-sm text-[#4E5652]">
                  We use your submitted details strictly for legitimate operational purposes:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#4E5652]">
                  <li>Delivering your secure Zoom webinar joining links and schedule reminders via WhatsApp &amp; Email.</li>
                  <li>Sending masterclass workbooks, automation blueprints, AI prompt sheets, and case study files.</li>
                  <li>Providing prompt customer support, handling billing queries, and verifying attendance.</li>
                  <li>Notifying you of advanced operational masterclasses or founder advisory cohorts.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">4. Data Protection &amp; Zero Spam Promise</h2>
                <div className="bg-[#F4F9F6] border-l-4 border-[#1E3A2F] p-4 rounded-r-xl">
                  <p className="text-sm text-[#1E3A2F] font-semibold">
                    🔒 Strict Confidentiality Guarantee: We do NOT sell, rent, trade, or share your contact numbers or enterprise details with third-party telemarketers or advertisers under any circumstances.
                  </p>
                </div>
                <p className="text-sm text-[#4E5652]">
                  All database communications are secured using industry-standard 256-bit SSL encryption. Data access is restricted strictly to authorized internal personnel managing masterclass coordination.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">5. Cookies &amp; Tracking Technologies</h2>
                <p className="text-sm text-[#4E5652]">
                  We use standard cookies and analytics tools (such as Google Analytics and Meta Pixel) to analyze landing page performance, measure ad conversions, and optimize user experience. You can disable cookies in your browser settings at any time without restricting essential page functionality.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">6. Your Rights &amp; Data Erasure</h2>
                <p className="text-sm text-[#4E5652]">
                  You have the right to request a copy of the personal details we hold about you or request complete deletion of your contact records from our communication lists. To opt-out of marketing communications, you can click "unsubscribe" in our emails, reply "STOP" on WhatsApp, or email us at <strong>support@autopilotbusinessai.com</strong>.
                </p>
              </section>
            </article>
          )}

          {/* TERMS OF SERVICE */}
          {policy === 'terms' && (
            <article className="space-y-8">
              <header className="border-b border-gray-100 pb-6">
                <div className="inline-flex items-center gap-1.5 bg-[#EDEBE4] text-[#1E3A2F] text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  <FileText className="w-3.5 h-3.5 text-[#E9AD29]" />
                  Masterclass Participation Agreement
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-[#1E3A2F] tracking-tight">
                  Terms of Service
                </h1>
                <p className="text-xs text-[#6B7280] mt-2">
                  Last Updated: November 2026 · Terms governing enrollment and workshop attendance
                </p>
              </header>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">1. Acceptance of Terms</h2>
                <p className="text-sm text-[#4E5652]">
                  By enrolling in or purchasing a ticket for the <strong>Auto Pilot Business AI Live Masterclass</strong>, you agree to abide by these Terms of Service. If you do not accept these conditions, you should not proceed with registration.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">2. Scope of Educational Service</h2>
                <p className="text-sm text-[#4E5652]">
                  Auto Pilot Business AI delivers a comprehensive live interactive digital masterclass conducted by Rohit Singh. The workshop provides actionable frameworks on AI-assisted business delegation, standard operating procedures (SOPs), process automation, and managerial autonomy.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">3. Registration &amp; Ticket Validity</h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#4E5652]">
                  <li>Each registration is valid for <strong>one business owner/representative</strong>. The private access link provided is non-transferable and mapped to the registered email and WhatsApp number.</li>
                  <li>Simultaneous logins from multiple devices using the same access link may result in automated suspension from the live session.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">4. Intellectual Property Rights</h2>
                <p className="text-sm text-[#4E5652]">
                  All training slides, video materials, framework templates, proprietary prompt architectures, and masterclass recordings are the exclusive intellectual property of <strong>Auto Pilot Business AI</strong> and Rohit Singh.
                </p>
                <div className="bg-[#FFFBEB] border-l-4 border-[#E9AD29] p-4 rounded-r-xl">
                  <p className="text-xs sm:text-sm text-[#92400E] font-medium">
                    ⚠️ Unauthorized recording, screen capture, duplication, resale, or public broadcasting of the masterclass content is strictly prohibited under Indian Copyright Law.
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">5. Code of Conduct</h2>
                <p className="text-sm text-[#4E5652]">
                  We maintain a respectful, growth-oriented environment for all participants. Any form of harassment, promotional spamming, offensive language, or solicitation in the live chat or Q&amp;A will result in immediate removal without refund.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">6. Governing Law &amp; Jurisdiction</h2>
                <p className="text-sm text-[#4E5652]">
                  These Terms are governed by and construed in accordance with the laws of India. Any legal disputes arising in connection with these terms shall fall exclusively under the jurisdiction of the competent courts of New Delhi, India.
                </p>
              </section>
            </article>
          )}

          {/* CANCELLATION & REFUND POLICY */}
          {policy === 'refund' && (
            <article className="space-y-8">
              <header className="border-b border-gray-100 pb-6">
                <div className="inline-flex items-center gap-1.5 bg-[#EDEBE4] text-[#1E3A2F] text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  <RefreshCw className="w-3.5 h-3.5 text-[#E9AD29]" />
                  Transparent &amp; Fair Guarantee
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-[#1E3A2F] tracking-tight">
                  Cancellation &amp; Refund Policy
                </h1>
                <p className="text-xs text-[#6B7280] mt-2">
                  Last Updated: November 2026 · Committed to zero-risk, high-value founder learning
                </p>
              </header>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">1. 100% Value Satisfaction Guarantee</h2>
                <p className="text-sm text-[#4E5652]">
                  At Auto Pilot Business AI, we stand firmly behind the quality, depth, and practical utility of our systems. If you attend the live masterclass and sincerely feel that the frameworks and practical demonstrations provided zero actionable value for your enterprise, we will gladly refund <strong>100% of your ₹299 ticket fee</strong>. No hard feelings.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">2. Refund Eligibility Criteria</h2>
                <p className="text-sm text-[#4E5652]">
                  To qualify for the 100% refund guarantee:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#4E5652]">
                  <li>You must have logged in and attended the live masterclass session.</li>
                  <li>Your refund request must be submitted within <strong>24 hours</strong> of the masterclass conclusion.</li>
                  <li>The request must be sent from your registered email address to <strong>support@autopilotbusinessai.com</strong> with your registered WhatsApp number and payment transaction ID.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">3. Processing &amp; Payout Timeline</h2>
                <p className="text-sm text-[#4E5652]">
                  Once your request is received and verified:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#4E5652]">
                  <li>Our team will acknowledge and approve your refund within 24 business hours.</li>
                  <li>The refund amount will be credited back to your original payment method (UPI / Bank Account / Card) within <strong>5 to 7 working days</strong>, subject to standard banking clearing times.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">4. Missed Session &amp; Reschedule Options</h2>
                <p className="text-sm text-[#4E5652]">
                  If an unforeseen business or personal emergency prevents you from attending the live session on your scheduled date:
                </p>
                <div className="bg-[#F4F9F6] border-l-4 border-[#1E3A2F] p-4 rounded-r-xl">
                  <p className="text-sm text-[#1E3A2F]">
                    ✨ <strong>Free Batch Shift:</strong> You may request a free transfer to the next available live batch by informing our support team at least 4 hours before the event, or within 24 hours post-event.
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">5. Organizer Cancellation Policy</h2>
                <p className="text-sm text-[#4E5652]">
                  In the rare event that Auto Pilot Business AI cancels or reschedules the masterclass due to severe technical failure, host illness, or unavoidable force majeure circumstances, you will be offered an automatic rollover to the revised date or an immediate 100% full refund upon your choice.
                </p>
              </section>
            </article>
          )}

          {/* EARNINGS DISCLAIMER */}
          {policy === 'disclaimer' && (
            <article className="space-y-8">
              <header className="border-b border-gray-100 pb-6">
                <div className="inline-flex items-center gap-1.5 bg-[#EDEBE4] text-[#1E3A2F] text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#E9AD29]" />
                  Regulatory &amp; Performance Transparency
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-[#1E3A2F] tracking-tight">
                  Earnings &amp; Results Disclaimer
                </h1>
                <p className="text-xs text-[#6B7280] mt-2">
                  Last Updated: November 2026 · Important statement on business transformations &amp; outcomes
                </p>
              </header>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">1. Educational Purpose Only</h2>
                <p className="text-sm text-[#4E5652]">
                  All material, case studies, frameworks, software demonstrations, and advice shared by <strong>Rohit Singh</strong> and <strong>Auto Pilot Business AI</strong> are strictly intended for educational, training, and general advisory purposes. Nothing on this website or during the live session constitutes professional financial, tax, or legal advice.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">2. Real Case Studies vs. Guaranteed Results</h2>
                <p className="text-sm text-[#4E5652]">
                  Throughout our landing pages and masterclass presentations, we reference authentic enterprise milestones — including businesses scaling from ₹5 Crore to ₹50 Crore+, saving 20+ owner hours per week, and automating complex operations.
                </p>
                <div className="bg-[#FFFBEB] border-l-4 border-[#E9AD29] p-4 rounded-r-xl">
                  <p className="text-xs sm:text-sm text-[#92400E] leading-relaxed">
                    <strong>Please Note:</strong> These examples represent real business results achieved by dedicated founders who rigorously implemented our automation frameworks. They are not intended as a guarantee or promise that you or your enterprise will achieve identical financial or operational figures.
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">3. Individual Business Factors</h2>
                <p className="text-sm text-[#4E5652]">
                  Your business success and operational transformation depend entirely on a multitude of factors specific to your organization, including:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#4E5652]">
                  <li>Your diligence and speed in executing the operational frameworks taught.</li>
                  <li>Your team’s technical willingness, size, and existing workflow culture.</li>
                  <li>Industry dynamics, economic market conditions, and capital structure.</li>
                  <li>Founder commitment to delegating daily firefighting.</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">4. Independent Due Diligence</h2>
                <p className="text-sm text-[#4E5652]">
                  As an entrepreneur or business executive, you retain complete authority and responsibility for all financial commitments, hiring decisions, process changes, and software implementations in your company. We encourage you to conduct independent review before adopting any third-party tools or frameworks.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#1E3A2F]">5. Third-Party Platform Affiliation Notice</h2>
                <p className="text-sm text-[#4E5652]">
                  This website is not affiliated with, endorsed by, or a part of Meta Platforms, Inc. (Facebook/Instagram) or Google LLC. All trademarks and brand identities displayed remain the property of their respective owners.
                </p>
              </section>
            </article>
          )}

          {/* Official Support Footer Box inside Document */}
          <div className="mt-12 pt-8 border-t border-gray-100 bg-[#FAF9F5] p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E3A2F]">
                Have questions regarding our policies?
              </p>
              <p className="text-xs text-[#6B7280] mt-1">
                Our support team is available Mon-Sat, 10:00 AM - 7:00 PM IST.
              </p>
            </div>
            <a
              href="mailto:support@autopilotbusinessai.com"
              className="inline-flex items-center gap-2 bg-[#1E3A2F] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#2D5645] transition shadow-sm"
            >
              <Mail className="w-3.5 h-3.5 text-[#E9AD29]" />
              <span>support@autopilotbusinessai.com</span>
            </a>
          </div>

        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-10 bg-gradient-to-r from-[#1E3A2F] to-[#152720] text-white rounded-3xl p-8 sm:p-10 border border-[#2D5645] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-block bg-[#E9AD29] text-black text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
              Live Masterclass with Rohit Singh
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">
              Ready to Automate Your Business?
            </h3>
            <p className="text-xs sm:text-sm text-[#A2B3AA] max-w-md">
              Learn the exact AI &amp; Delegation frameworks used by 50,000+ Indian founders. 100% Money-Back Guarantee.
            </p>
          </div>
          <button
            onClick={onOpenRegister}
            className="w-full sm:w-auto bg-[#E9AD29] hover:bg-[#d89e24] text-black font-black text-sm sm:text-base px-8 py-4 rounded-2xl shadow-lg transition transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            Claim Your Seat @ ₹299
          </button>
        </div>

      </main>

      {/* Mini Footer */}
      <footer className="border-t border-[#DCD7C9] py-8 text-center text-xs text-[#6B7280]">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>&copy; {new Date().getFullYear()} Auto Pilot Business AI. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => onSelectPolicy(t.id)}
                className="hover:text-[#1E3A2F] underline"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </footer>

    </div>
  );
}

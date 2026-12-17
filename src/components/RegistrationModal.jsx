import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';
import { EVENT_DATA } from '../data/eventData';
import { getStoredUtms, trackCompleteRegistration } from '../utils/tracking';

function getSavedRegistration() {
  try {
    const raw = localStorage.getItem('apba_last_registration');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.name && parsed.phone && parsed.email) return parsed;
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export default function RegistrationModal({ onClose }) {
  const settings = DEFAULT_SETTINGS;
  const savedLead = getSavedRegistration();

  const [step, setStep] = useState(savedLead ? 2 : 1);
  const [alreadySubmitted, setAlreadySubmitted] = useState(Boolean(savedLead));
  const [utms, setUtms] = useState({});
  const [formData, setFormData] = useState({
    name: savedLead?.name || "",
    organization: savedLead?.organization || "",
    phone: savedLead?.phone || "",
    email: savedLead?.email || "",
    employees: savedLead?.employees || "",
    turnover: savedLead?.turnover || "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setUtms(getStoredUtms());
  }, []);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Please enter your full name";
    if (!/^\d{10}$/.test(formData.phone.trim())) {
      errs.phone = "Enter valid 10-digit WhatsApp number";
    }
    if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      errs.email = "Enter valid email address";
    }
    if (!formData.employees) {
      errs.employees = "Please select team size";
    }
    return errs;
  };

  const handleInputChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    const capturedUtms = getStoredUtms();
    const leadPayload = {
      ...formData,
      ...capturedUtms,
      eventDate: settings.aibb_event_date,
      eventTime: settings.aibb_event_time,
      submittedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem('apba_last_registration', JSON.stringify(leadPayload));
      window.__AUTOPILOT_LAST_LEAD__ = leadPayload;
    } catch {
      // Ignore storage failures
    }

    // Fire Meta Pixel CompleteRegistration strictly once with captured UTMs
    trackCompleteRegistration(formData);

    // Forward form lead + UTMs to Google Apps Script Webhook when configured
    if (settings.webhook_url) {
      fetch(settings.webhook_url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(leadPayload),
        keepalive: true,
      }).catch(() => {
        // Non-blocking background sync
      });
    }

    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl shadow-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto text-white">

        {/* Header */}
        <div className="bg-[#152720] border-b border-[#2D5645] rounded-t-3xl p-4 sm:p-6 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-[#1E3A2F] text-gray-300 hover:text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-block bg-[#E9AD29] text-[#152720] text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider mb-1.5">
            {alreadySubmitted ? "ALREADY REGISTERED · PASS ACTIVE" : "FREE LIVE WORKSHOP PASS"}
          </div>

          <h3 className="font-display text-lg sm:text-2xl font-bold text-white leading-tight pr-8">
            {alreadySubmitted ? "Your Form Is Already Submitted" : "Reserve Your Free Seat"}
          </h3>
          <p className="text-xs text-[#A2B3AA] mt-0.5">
            {settings.aibb_event_date} · {settings.aibb_event_time} (Live on Zoom)
          </p>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-7">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">

              {/* Hidden UTM Attribution Inputs */}
              {Object.entries(utms).map(([k, v]) => (
                <input key={k} type="hidden" name={k} value={String(v || '')} />
              ))}

              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="w-full bg-[#152720] border border-[#2D5645] focus:border-[#E9AD29] rounded-2xl px-4 py-3 text-white text-sm outline-none transition placeholder-gray-500"
                />
                {errors.name && (
                  <p className="text-rose-400 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength="10"
                    placeholder="10-digit mobile"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-[#152720] border border-[#2D5645] focus:border-[#E9AD29] rounded-2xl px-4 py-3 text-white text-sm outline-none transition placeholder-gray-500"
                  />
                  {errors.phone && (
                    <p className="text-rose-400 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full bg-[#152720] border border-[#2D5645] focus:border-[#E9AD29] rounded-2xl px-4 py-3 text-white text-sm outline-none transition placeholder-gray-500"
                  />
                  {errors.email && (
                    <p className="text-rose-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Company Name */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
                  Company / Business Name
                </label>
                <input
                  type="text"
                  placeholder="Your enterprise name"
                  value={formData.organization}
                  onChange={(e) => handleInputChange("organization", e.target.value)}
                  className="w-full bg-[#152720] border border-[#2D5645] focus:border-[#E9AD29] rounded-2xl px-4 py-3 text-white text-sm outline-none transition placeholder-gray-500"
                />
              </div>

              {/* Number of Employees & Turnover */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
                    Number of Employees *
                  </label>
                  <select
                    required
                    value={formData.employees}
                    onChange={(e) => handleInputChange("employees", e.target.value)}
                    className="w-full bg-[#152720] border border-[#2D5645] focus:border-[#E9AD29] rounded-2xl px-4 py-3 text-white text-sm outline-none transition"
                  >
                    <option value="">Select Team Size</option>
                    <option value="1 - 9 Employees">1 - 9 Employees</option>
                    <option value="10 - 25 Employees">10 - 25 Employees</option>
                    <option value="25+ Employees">25+ Employees</option>
                  </select>
                  {errors.employees && (
                    <p className="text-rose-400 text-xs mt-1">{errors.employees}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
                    Annual Turnover (Approx.)
                  </label>
                  <select
                    value={formData.turnover}
                    onChange={(e) => handleInputChange("turnover", e.target.value)}
                    className="w-full bg-[#152720] border border-[#2D5645] focus:border-[#E9AD29] rounded-2xl px-4 py-3 text-white text-sm outline-none transition"
                  >
                    <option value="">Select Turnover</option>
                    <option value="Under 1 Cr">Under ₹1 Crore</option>
                    <option value="1 - 5 Cr">₹1 Crore - ₹5 Crore</option>
                    <option value="5 - 25 Cr">₹5 Crore - ₹25 Crore</option>
                    <option value="25 Cr+">₹25 Crore+</option>
                  </select>
                </div>
              </div>

              {/* Free Pass Summary */}
              <div className="bg-[#152720] border border-[#2D5645] rounded-2xl p-4 flex items-center justify-between gap-3 text-xs">
                <div>
                  <p className="text-[#A2B3AA]">
                    Standard Workshop Fee: <span className="line-through text-gray-500">₹{EVENT_DATA.originalPrice}</span>
                  </p>
                  <p className="text-[#E9AD29] font-bold text-sm mt-0.5">
                    This Sunday Special: FREE Pass
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#75C49B] shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Zero Payment Needed</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-bold text-sm sm:text-base py-4 px-6 rounded-full flex items-center justify-between shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.02] group cursor-pointer"
              >
                <span>{loading ? "Confirming Your Free Seat..." : "CONFIRM FREE SEAT NOW"}</span>
                <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform ml-2">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>

              <p className="text-[11px] text-center text-[#84948C]">
                Instant Zoom Link &amp; Implementation Templates Sent via WhatsApp &amp; Email
              </p>
            </form>
          ) : (
            <div className="text-center py-6 sm:py-8 space-y-4">
              <div className="w-16 h-16 bg-[#152720] border-2 border-[#75C49B] rounded-full flex items-center justify-center mx-auto text-[#75C49B] shadow-xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {alreadySubmitted ? "Your Form Is Already Submitted!" : "Free Seat Confirmed!"}
              </h3>
              <p className="text-sm text-[#A2B3AA] max-w-sm mx-auto leading-relaxed">
                {alreadySubmitted ? (
                  <>
                    Hi <strong className="text-white">{formData.name}</strong>, your form has already been submitted and your free Zoom workshop seat is reserved:
                  </>
                ) : (
                  <>
                    Welcome aboard, <strong className="text-white">{formData.name}</strong>! Your Zoom joining link and templates have been reserved for:
                  </>
                )}
              </p>
              <div className="bg-[#152720] border border-[#2D5645] rounded-2xl p-4 max-w-sm mx-auto text-xs text-left space-y-1.5">
                <p><strong className="text-white">Email:</strong> {formData.email}</p>
                <p><strong className="text-white">WhatsApp:</strong> +91 {formData.phone}</p>
                <p><strong className="text-white">Team Size:</strong> {formData.employees}</p>
                <p><strong className="text-white">Schedule:</strong> {settings.aibb_event_date} · {settings.aibb_event_time}</p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={settings.aibb_whatsapp_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-[#0E1A15] font-bold text-sm py-3 px-6 rounded-full transition shadow-lg inline-flex items-center gap-1.5"
                >
                  <span>Join VIP WhatsApp Group</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  onClick={onClose}
                  className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-bold text-sm py-3 px-7 rounded-full transition shadow-lg cursor-pointer"
                >
                  Close &amp; Return To Page
                </button>
              </div>
              {alreadySubmitted && (
                <p className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      try { localStorage.removeItem('apba_last_registration'); } catch {}
                      setAlreadySubmitted(false);
                      setFormData({ name: "", organization: "", phone: "", email: "", employees: "", turnover: "" });
                      setStep(1);
                    }}
                    className="text-[11px] text-[#8FA197] hover:text-[#E9AD29] underline transition cursor-pointer"
                  >
                    Register a different team member?
                  </button>
                </p>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

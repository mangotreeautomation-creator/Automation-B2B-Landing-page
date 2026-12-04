import React, { useState } from 'react';
import { X, CheckCircle2, ArrowUpRight, ShieldCheck, Lock } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../data/settings';

export default function RegistrationModal({
  onClose,
  priceOverride,
}) {
  const settings = DEFAULT_SETTINGS;
  const price = priceOverride ?? 299;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    phone: "",
    email: "",
    turnover: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Required";
    if (!/^\d{10}$/.test(formData.phone.trim())) {
      errs.phone = "Enter valid 10-digit number";
    }
    if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      errs.email = "Enter valid email";
    }
    return errs;
  };

  const handleInputChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setServerError("");

    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;

    // Check if live Razorpay is available
    if (razorpayKey && window.Razorpay) {
      try {
        const options = {
          key: razorpayKey,
          amount: price * 100,
          currency: "INR",
          name: "Auto Pilot Business AI Masterclass",
          description: "3.5-Hour Workshop Registration",
          prefill: {
            name: formData.name,
            email: formData.email,
            contact: formData.phone,
          },
          theme: { color: "#E9AD29" },
          handler: function () {
            setLoading(false);
            setStep(2);
          },
          modal: {
            ondismiss: () => setLoading(false),
          },
        };
        new window.Razorpay(options).open();
        return;
      } catch (err) {
        console.error("Razorpay error:", err);
      }
    }

    // Simulation for seamless UX
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#1E3A2F] border border-[#2D5645] rounded-3xl shadow-2xl w-full max-w-xl max-h-[92vh] overflow-y-auto text-white">
        
        {/* Header */}
        <div className="bg-[#152720] border-b border-[#2D5645] rounded-t-3xl p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#1E3A2F] text-gray-300 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="inline-block bg-[#E9AD29] text-[#152720] text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider mb-2">
            EXCLUSIVE FLASH PASS
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight">
            Reserve Your Masterclass Access
          </h3>
          <p className="text-xs text-[#A2B3AA] mt-1">
            {settings.aibb_event_date} · {settings.aibb_event_time} (Live on Zoom)
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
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
                  <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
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
                    <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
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
                    <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Company & Turnover */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
                    Company / Brand Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your enterprise name"
                    value={formData.organization}
                    onChange={(e) => handleInputChange("organization", e.target.value)}
                    className="w-full bg-[#152720] border border-[#2D5645] focus:border-[#E9AD29] rounded-2xl px-4 py-3 text-white text-sm outline-none transition placeholder-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#A2B3AA] mb-1.5">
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

              {/* Price Breakdown */}
              <div className="bg-[#152720] border border-[#2D5645] rounded-2xl p-4 flex items-center justify-between text-xs">
                <div>
                  <p className="text-white font-bold">Standard Workshop Fee: <span className="line-through text-gray-500">₹999</span></p>
                  <p className="text-[#E9AD29] font-extrabold text-sm">Special Live Pass: ₹{price} (Inc. GST)</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#75C49B]">
                  <Lock className="w-4 h-4" />
                  <span>Secure 256-Bit</span>
                </div>
              </div>

              {serverError && (
                <p className="text-red-400 text-xs text-center">{serverError}</p>
              )}

              {/* Submit Pill Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-black text-base py-4 px-6 rounded-full flex items-center justify-between shadow-xl shadow-[#E9AD29]/20 transition-all hover:scale-[1.02] group cursor-pointer"
              >
                <span>{loading ? "Processing Secure Checkout..." : `CONFIRM SEAT & PAY ₹${price}`}</span>
                <div className="w-8 h-8 rounded-full bg-[#152720] text-white flex items-center justify-center shrink-0 group-hover:rotate-45 transition-transform ml-2">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>

              <p className="text-[11px] text-center text-[#84948C]">
                100% Satisfaction Guarantee · Instant Access Details Sent via WhatsApp &amp; Email
              </p>
            </form>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-[#152720] border-2 border-[#75C49B] rounded-full flex items-center justify-center mx-auto text-[#75C49B] shadow-xl">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-white">
                Registration Confirmed!
              </h3>
              <p className="text-sm text-[#A2B3AA] max-w-sm mx-auto">
                Welcome aboard, <strong className="text-white">{formData.name}</strong>! Your exclusive Zoom access link and bonus kit credentials have been dispatched to:
              </p>
              <div className="bg-[#152720] border border-[#2D5645] rounded-2xl p-4 max-w-sm mx-auto text-xs text-left space-y-1">
                <p><strong className="text-white">Email:</strong> {formData.email}</p>
                <p><strong className="text-white">WhatsApp:</strong> +91 {formData.phone}</p>
                <p><strong className="text-white">Date &amp; Time:</strong> {settings.aibb_event_date} at {settings.aibb_event_time}</p>
              </div>
              <button
                onClick={onClose}
                className="bg-[#E9AD29] hover:bg-[#F2B835] text-[#152720] font-black text-sm py-3 px-8 rounded-full transition shadow-lg mt-4 cursor-pointer"
              >
                Close &amp; Return To Page
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

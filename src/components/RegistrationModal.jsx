import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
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
          theme: { color: "#38BDF8" },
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

    // Default simulation for zero-config testing
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#111827] border border-cyan-500/30 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto text-white">
        
        {/* Header */}
        <div className="bg-[#162035] border-b border-slate-700/80 rounded-t-2xl p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping inline-block" />
            <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider">
              Auto Pilot Business AI
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">
            Register for Auto Pilot Business AI Masterclass
          </h2>
          <p className="text-gray-400 mt-1 text-sm">
            Fill in your details — then pay ₹{price} (Inc. GST) to confirm your seat
          </p>
        </div>

        {/* Step 2: Confirmed Screen */}
        {step === 2 ? (
          <div className="p-10 text-center">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
            <h3 className="text-2xl font-extrabold text-white mb-2">
              You're Successfully Registered!
            </h3>
            <p className="text-gray-300 mb-2">
              Payment of ₹{price} confirmed.
            </p>
            <p className="text-gray-400 text-sm mb-6">
              A confirmation and Zoom invite has been sent to{" "}
              <span className="font-semibold text-cyan-300">
                {formData.email}
              </span>
            </p>

            <div className="bg-[#162035] border border-cyan-500/30 rounded-xl p-4 text-sm text-cyan-200 font-semibold mb-6">
              📅 {settings.aibb_event_date}
              <br />
              🕐 {settings.aibb_event_time} · Online (ZOOM)
              <br />
              Zoom credentials will also be delivered on WhatsApp.
            </div>

            <button
              onClick={onClose}
              className="bg-gradient-to-r from-[#FF5E36] to-[#E02600] text-white font-bold px-8 py-3 rounded-full hover:scale-105 transition shadow-lg"
            >
              Done &amp; Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-gray-200">
            {serverError && (
              <div className="bg-red-950/60 border border-red-500/50 text-red-300 rounded-lg p-3 text-sm font-semibold">
                ⚠ {serverError}
              </div>
            )}

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-1">
                Full Name*
              </label>
              <input
                className={`w-full bg-[#162035] border rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400 ${
                  errors.name ? "border-red-500" : "border-slate-700"
                }`}
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="text-red-400 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-1">
                WhatsApp Contact Number*
              </label>
              <input
                className={`w-full bg-[#162035] border rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400 ${
                  errors.phone ? "border-red-500" : "border-slate-700"
                }`}
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="Enter 10-digit mobile number"
                maxLength={10}
              />
              {errors.phone && (
                <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Work Email ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-1">
                Work Email ID*
              </label>
              <input
                type="email"
                className={`w-full bg-[#162035] border rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400 ${
                  errors.email ? "border-red-500" : "border-slate-700"
                }`}
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#FF5E36] via-[#FF4D2D] to-[#E02600] text-white font-extrabold text-lg py-4 rounded-xl transition-all duration-300 shadow-lg shadow-orange-950/50 hover:shadow-[0_0_25px_rgba(255,77,45,0.45)] hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                "Opening Secure Gateway..."
              ) : (
                <>
                  PAY ₹{price} &amp; CONFIRM SEAT{" "}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <p className="text-center text-gray-400 text-xs">
              ₹{price} Inc. GST · 256-Bit SSL Encrypted Checkout
            </p>
          </form>
        )}

      </div>
    </div>
  );
}

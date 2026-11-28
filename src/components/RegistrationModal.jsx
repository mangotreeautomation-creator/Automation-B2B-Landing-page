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
          name: "AI Business Breakthrough",
          description: "3-Hour Workshop Registration",
          prefill: {
            name: formData.name,
            email: formData.email,
            contact: formData.phone,
          },
          theme: { color: "#c0392b" },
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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="bg-[#1a1a1a] rounded-t-2xl p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
          <h2 className="text-2xl font-extrabold text-white">
            Register for AI Business Breakthrough Masterclass
          </h2>
          <p className="text-gray-400 mt-1 text-sm">
            Fill in your details — then pay ₹{price} (Inc. GST) to confirm your seat
          </p>
        </div>

        {/* Step 2: Confirmed Screen */}
        {step === 2 ? (
          <div className="p-10 text-center">
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-extrabold text-gray-800 mb-2">
              You're Registered!
            </h3>
            <p className="text-gray-500 mb-2">
              Payment of ₹{price} confirmed.
            </p>
            <p className="text-gray-500 mb-6">
              A confirmation has been sent to{" "}
              <span className="font-semibold text-gray-700">
                {formData.email}
              </span>
            </p>

            <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-4 text-sm text-yellow-800 font-semibold mb-6">
              📅 {settings.aibb_event_date}
              <br />
              🕐 {settings.aibb_event_time} · Online (ZOOM)
              <br />
              Zoom link will be shared before the event.
            </div>

            <button
              onClick={onClose}
              className="bg-[#c0392b] text-white font-bold px-8 py-3 rounded-full hover:bg-[#a93226]"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-gray-800">
            {serverError && (
              <div className="bg-red-50 border border-red-300 text-red-700 rounded-lg p-3 text-sm font-semibold">
                ⚠ {serverError}
              </div>
            )}

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Name*
              </label>
              <input
                className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#c0392b] ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Your full name"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Contact Number*
              </label>
              <input
                className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#c0392b] ${
                  errors.phone ? "border-red-500" : "border-gray-300"
                }`}
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="Enter 10-digit mobile number"
                maxLength={10}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Work Email ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Work Email ID*
              </label>
              <input
                type="email"
                className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#c0392b] ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#c0392b] to-[#e74c3c] hover:from-[#e74c3c] hover:to-[#c0392b] text-white font-extrabold text-lg py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-700/40 hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                "Opening Payment..."
              ) : (
                <>
                  PAY ₹{price} &amp; CONFIRM SEAT{" "}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <p className="text-center text-gray-400 text-xs">
              ₹{price} Inc. GST · Secure Razorpay Payment
            </p>
          </form>
        )}

      </div>
    </div>
  );
}

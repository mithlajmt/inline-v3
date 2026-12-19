"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  destination: string;
  studyLevel: string;
  intake: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  phone: "",
  email: "",
  destination: "United Kingdom",
  studyLevel: "Postgraduate (Masters)",
  intake: "2025 Intake",
  notes: "",
};

const DESTINATIONS = [
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "Ireland & Europe",
  "Not Sure — Need Guidance",
];

const STUDY_LEVELS = [
  "Undergraduate",
  "Postgraduate (Masters)",
  "MBA / Executive",
  "PhD / Research",
  "Diploma / Pathway",
];

const INTAKES = [
  "2025 Intake",
  "2026 Intake",
  "Flexible / Exploring",
];

export default function ConsultationModal({
  isOpen,
  onClose,
}: ConsultationModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setError(null);
    setSubmitted(false);
    setForm(INITIAL_FORM);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.fullName.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedEmail = form.email.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail) {
      setError("Please fill in your name, phone number, and email address.");
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Inline Studylinks! I would like to book a free consultation.\nName: ${form.fullName}\nPhone: ${form.phone}\nEmail: ${form.email}\nDestination: ${form.destination}\nLevel: ${form.studyLevel} (${form.intake})${
      form.notes.trim() ? `\nNotes: ${form.notes.trim()}` : ""
    }`
  );
  const phoneDigits = siteConfig.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${phoneDigits}?text=${whatsappMessage}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-slate-200/90 shadow-[0_28px_70px_-15px_rgba(11,37,69,0.35)]">
        {/* Top Header */}
        <div className="relative bg-gradient-to-br from-[#0B2545] via-[#133B6E] to-[#1E569B] px-6 py-5 text-white">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close consultation form"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-sky-100 mb-2.5">
            <Sparkles className="w-3 h-3 text-sky-300" />
            <span>100% Free Overseas Strategy Session</span>
          </div>

          <h2
            id="consultation-modal-title"
            className="text-xl sm:text-2xl font-bold tracking-tight"
          >
            Book Free Consultation
          </h2>
          <p className="text-xs sm:text-sm text-sky-100/90 mt-1">
            Speak 1-on-1 with our certified Velicham &amp; Inline Study Links mentors.
          </p>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="p-6 sm:p-7 text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-600 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <h3 className="text-lg font-bold text-[#0B2545]">
              Consultation Request Received
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Thank you, <strong className="text-[#0B2545]">{form.fullName}</strong>.
              Our admissions advisor for{" "}
              <strong className="text-[#3274b5]">{form.destination}</strong> will
              reach out to <span className="font-medium">{form.phone}</span> shortly.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#20BA59] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Connect Now on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label
                htmlFor="consult-name"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3274b5]/25 focus:border-[#3274b5] transition-all"
                />
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="consult-phone"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Phone / WhatsApp <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="consult-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3274b5]/25 focus:border-[#3274b5] transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-email"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="consult-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3274b5]/25 focus:border-[#3274b5] transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Destination */}
            <div>
              <label
                htmlFor="consult-destination"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Preferred Study Destination
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="consult-destination"
                  value={form.destination}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, destination: e.target.value }))
                  }
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#3274b5]/25 focus:border-[#3274b5] transition-all"
                >
                  {DESTINATIONS.map((dest) => (
                    <option key={dest} value={dest}>
                      {dest}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Study Level & Intake */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="consult-level"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Study Level
                </label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="consult-level"
                    value={form.studyLevel}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, studyLevel: e.target.value }))
                    }
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#3274b5]/25 focus:border-[#3274b5] transition-all"
                  >
                    {STUDY_LEVELS.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-intake"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Target Intake
                </label>
                <div className="relative">
                  <CalendarCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="consult-intake"
                    value={form.intake}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, intake: e.target.value }))
                    }
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#3274b5]/25 focus:border-[#3274b5] transition-all"
                  >
                    {INTAKES.map((intake) => (
                      <option key={intake} value={intake}>
                        {intake}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Optional Notes */}
            <div>
              <label
                htmlFor="consult-notes"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Course or Academic Background (Optional)
              </label>
              <textarea
                id="consult-notes"
                rows={2}
                value={form.notes}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder="e.g. B.Tech CSE, looking for MSc Data Science in UK..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3274b5]/25 focus:border-[#3274b5] transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B2545] hover:bg-[#3274b5] text-white text-sm font-bold tracking-wide shadow-[0_10px_25px_-8px_rgba(11,37,69,0.45)] transition-all cursor-pointer active:scale-[0.99]"
            >
              <span>Confirm Free Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

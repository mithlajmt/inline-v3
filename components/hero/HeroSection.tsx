"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import ConsultationModal from "@/components/consultation/ConsultationModal";

const LIGHT_MOTES = [
  { left: "14%", top: "48%", size: 2.5, delay: "0s", duration: "7.5s" },
  { left: "22%", top: "32%", size: 2, delay: "1.2s", duration: "8.5s" },
  { left: "31%", top: "62%", size: 2.5, delay: "2.4s", duration: "9s" },
  { left: "40%", top: "24%", size: 1.8, delay: "0.8s", duration: "10s" },
  { left: "60%", top: "22%", size: 2, delay: "1.9s", duration: "8.8s" },
  { left: "68%", top: "58%", size: 2.5, delay: "0.5s", duration: "9.4s" },
  { left: "78%", top: "36%", size: 2, delay: "3.1s", duration: "7.8s" },
  { left: "86%", top: "52%", size: 2.5, delay: "1.6s", duration: "8.2s" },
];

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative w-full min-h-screen overflow-hidden flex flex-col justify-center bg-[#f4f8fd] pt-24 pb-20 sm:pb-24">
      {/* 1. Photorealistic Light White-Marble & Royal-Blue Ceremonial Stage */}
      <Image
        src="/images/hero/velicham-stage-light.jpg"
        alt=""
        fill
        preload
        quality={92}
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-bottom select-none pointer-events-none"
      />

      {/* 2. Subtle Pearl-White Soft Radiance for Razor-Sharp Text Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse 52% 48% at 50% 42%, rgba(255, 255, 255, 0.52) 0%, rgba(244, 248, 253, 0.18) 65%, rgba(226, 236, 249, 0.16) 100%)",
        }}
      />

      {/* 3. Subtle Soft Daylight & Pale Sky Glow Behind Emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
      >
        <div
          className="w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] rounded-full blur-3xl animate-aura-pulse -translate-y-16"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 250, 235, 0.72) 0%, rgba(186, 214, 246, 0.24) 45%, transparent 74%)",
          }}
        />
      </div>

      {/* 4. Delicate Rotating Sapphire-Blue Astronomical Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center -translate-y-20 sm:-translate-y-24"
      >
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] md:w-[560px] md:h-[560px] opacity-35"
        >
          <defs>
            <linearGradient id="halo-blue-outer" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e4e8c" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#3274b5" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0b2545" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          <g className="animate-slow-spin origin-center" style={{ transformBox: "view-box" }}>
            <circle cx="300" cy="300" r="268" stroke="url(#halo-blue-outer)" strokeWidth="0.9" />
            <circle
              cx="300"
              cy="300"
              r="254"
              stroke="#3274b5"
              strokeWidth="0.7"
              strokeDasharray="2 10"
              opacity="0.48"
            />
            {[0, 90, 180, 270].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 300 300)`}>
                <polygon points="300,26 304,32 300,38 296,32" fill="#1e4e8c" opacity="0.65" />
              </g>
            ))}
          </g>

          <g
            className="animate-slow-spin-reverse origin-center"
            style={{ transformBox: "view-box" }}
          >
            <circle
              cx="300"
              cy="300"
              r="202"
              stroke="#1e4e8c"
              strokeWidth="0.65"
              strokeDasharray="48 16 4 16"
              opacity="0.32"
            />
            <ellipse
              cx="300"
              cy="300"
              rx="202"
              ry="78"
              stroke="#3274b5"
              strokeWidth="0.55"
              opacity="0.16"
              transform="rotate(-24 300 300)"
            />
          </g>
        </svg>
      </div>

      {/* 5. Sparse Floating Sky-Blue Light Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {LIGHT_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#3274b5]/45"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              boxShadow: "0 0 8px rgba(50, 116, 181, 0.35)",
              animation: `mote-drift ${mote.duration} ease-in-out ${mote.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* 6. Central Ceremonial Emblem & Regal Navy-Blue Typography */}
      <div className="relative z-20 w-full max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center -mt-10 sm:-mt-14">
        {/* Official Inauguration Eyebrow */}
        <div
          className="animate-stage-fade-up inline-flex items-center gap-3 mb-4 sm:mb-5 px-4 py-1.5 rounded-full border border-[#3274b5]/25 bg-white/75 backdrop-blur-md shadow-[0_4px_16px_-4px_rgba(11,37,69,0.08)]"
          style={{ animationDelay: "0.05s" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#3274b5] shadow-[0_0_6px_rgba(50,116,181,0.55)]" />
          <span
            className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#174378]"
            style={{ fontFamily: "var(--font-cinzel), Georgia, serif" }}
          >
            Official Inaugural Edition
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#3274b5] shadow-[0_0_6px_rgba(50,116,181,0.55)]" />
        </div>

        {/* Central Velicham Emblem */}
        <div
          className="animate-stage-fade-up relative flex items-center justify-center mb-2 sm:mb-3"
          style={{ animationDelay: "0.14s" }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full blur-2xl opacity-65 scale-95"
            style={{
              background:
                "radial-gradient(circle, rgba(254, 243, 199, 0.72) 0%, rgba(219, 234, 254, 0.35) 55%, transparent 78%)",
            }}
          />
          <Image
            src="/images/hero/velicham_logo.webp"
            alt="Velicham Logo"
            width={260}
            height={260}
            loading="eager"
            className="relative w-36 sm:w-48 md:w-56 h-auto object-contain select-none drop-shadow-[0_10px_24px_rgba(11,37,69,0.14)]"
          />
        </div>

        {/* Title: Velicham (Sculpted Royal Navy & Sapphire Blue Serif) */}
        <h1
          className="animate-stage-fade-up text-royal-blue-shimmer text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-bold tracking-[0.02em] select-none leading-[1.06] pb-1 drop-shadow-[0_8px_22px_rgba(11,37,69,0.10)]"
          style={{
            fontFamily: "var(--font-playfair), Georgia, Cambria, serif",
            animationDelay: "0.24s",
          }}
        >
          Velicham
        </h1>

        {/* Ornamental Sapphire-Blue Hairline Divider with Center Diamond */}
        <div
          aria-hidden="true"
          className="animate-stage-fade-up mt-3 sm:mt-4 flex items-center justify-center gap-3 w-full max-w-xs sm:max-w-sm"
          style={{ animationDelay: "0.32s" }}
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#3274b5]/55 to-[#0b2545]" />
          <span className="h-2 w-2 rotate-45 border border-[#1e4e8c] bg-[#3274b5]/30 shadow-[0_0_8px_rgba(50,116,181,0.35)]" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#3274b5]/55 to-[#0b2545]" />
        </div>

        {/* Tagline: Malayalam Script in Crisp Deep Navy */}
        <p
          className="animate-stage-fade-up mt-4 sm:mt-5 text-[#0f2942] text-lg sm:text-2xl md:text-[1.7rem] font-semibold tracking-wide leading-relaxed select-none max-w-2xl"
          style={{
            fontFamily: "var(--font-malayalam), 'Noto Serif Malayalam', serif",
            animationDelay: "0.4s",
          }}
        >
          വിദ്യാഭ്യാസത്തിലൂടെയും കരിയറിലൂടെയും വെളിച്ചത്തിലേക്ക്
        </p>

        {/* Sub-Branding: powered by INLINE STUDY LINKS */}
        <div
          className="animate-stage-fade-up mt-5 sm:mt-6 flex items-center justify-center gap-3 sm:gap-4 select-none"
          style={{ animationDelay: "0.48s" }}
        >
          <div className="h-[1px] w-10 sm:w-20 md:w-28 bg-gradient-to-r from-transparent to-[#3274b5]/60" />
          <span className="text-[11px] sm:text-xs md:text-sm text-slate-600 tracking-[0.18em] uppercase">
            powered by{" "}
            <strong
              className="font-bold text-[#0b2545] tracking-[0.22em]"
              style={{ fontFamily: "var(--font-cinzel), Georgia, serif" }}
            >
              Inline Study Links
            </strong>
          </span>
          <div className="h-[1px] w-10 sm:w-20 md:w-28 bg-gradient-to-l from-transparent to-[#3274b5]/60" />
        </div>

        {/* Primary CTA: Book Free Consultation */}
        <div
          className="animate-stage-fade-up mt-7 sm:mt-8"
          style={{ animationDelay: "0.56s" }}
        >
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-gradient-to-r from-[#0b2545] via-[#174378] to-[#1e4e8c] hover:from-[#174378] hover:to-[#3274b5] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-[0_14px_30px_-8px_rgba(11,37,69,0.45)] hover:shadow-[0_18px_36px_-8px_rgba(50,116,181,0.5)] border border-white/15 transition-all duration-200 cursor-pointer active:scale-[0.98]"
          >
            <CalendarCheck className="w-4 h-4 text-sky-200" strokeWidth={2} />
            <span>Book Free Consultation</span>
            <ArrowUpRight className="w-4 h-4 text-sky-200 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* 7. Bottom Edge Subtle Sapphire Hairline Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#3274b5]/45 to-transparent"
      />

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}

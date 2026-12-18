"use client";

import React from "react";
import Image from "next/image";

const GOLD_MOTES = [
  { left: "14%", top: "48%", size: 2.5, delay: "0s", duration: "7.5s" },
  { left: "22%", top: "32%", size: 2, delay: "1.2s", duration: "8.5s" },
  { left: "31%", top: "62%", size: 2.5, delay: "2.4s", duration: "9s" },
  { left: "40%", top: "24%", size: 1.8, delay: "0.8s", duration: "10s" },
  { left: "60%", top: "22%", size: 2, delay: "1.9s", duration: "8.8s" },
  { left: "68%", top: "58%", size: 2.5, delay: "0.5s", duration: "9.4s" },
  { left: "78%", top: "36%", size: 2, delay: "3.1s", duration: "7.8s" },
  { left: "86%", top: "52%", size: 2.5, delay: "1.6s", duration: "8.2s" },
  { left: "48%", top: "18%", size: 1.5, delay: "2.8s", duration: "10.5s" },
  { left: "54%", top: "70%", size: 2, delay: "3.6s", duration: "9.2s" },
];

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex flex-col justify-center bg-[#031917] pt-24 pb-20 sm:pb-24">
      {/* 1. Photorealistic Ceremonial Stage Backdrop */}
      <Image
        src="/images/hero/velicham-stage-bg.jpg"
        alt=""
        fill
        preload
        quality={92}
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-bottom select-none pointer-events-none"
      />

      {/* 2. Atmospheric Depth Vignettes & Contrast Balance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse 56% 52% at 50% 42%, rgba(4, 29, 25, 0.14) 0%, rgba(2, 18, 16, 0.42) 68%, rgba(1, 10, 9, 0.72) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 z-10 bg-gradient-to-b from-[#021210]/75 to-transparent"
      />

      {/* 3. Subtle Volumetric Golden Illumination Behind Emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
      >
        <div
          className="w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] rounded-full blur-3xl animate-aura-pulse -translate-y-16"
          style={{
            background:
              "radial-gradient(circle, rgba(243, 215, 138, 0.22) 0%, rgba(212, 170, 79, 0.10) 38%, rgba(14, 77, 64, 0.08) 65%, transparent 80%)",
          }}
        />
      </div>

      {/* 4. Delicate Rotating Brass Astrolabe / Meridian Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center -translate-y-20 sm:-translate-y-24"
      >
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] md:w-[560px] md:h-[560px] opacity-40"
        >
          <defs>
            <linearGradient id="halo-gold-outer" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f3d78a" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#c89b3c" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#f3d78a" stopOpacity="0.5" />
            </linearGradient>
          </defs>

          {/* Outer Graduated Ring */}
          <g className="animate-slow-spin origin-center" style={{ transformBox: "view-box" }}>
            <circle
              cx="300"
              cy="300"
              r="268"
              stroke="url(#halo-gold-outer)"
              strokeWidth="0.9"
            />
            <circle
              cx="300"
              cy="300"
              r="254"
              stroke="#d4aa4f"
              strokeWidth="0.7"
              strokeDasharray="2 10"
              opacity="0.55"
            />
            {/* Cardinal diamond ticks */}
            {[0, 90, 180, 270].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 300 300)`}>
                <polygon points="300,26 304,32 300,38 296,32" fill="#f3d78a" opacity="0.75" />
              </g>
            ))}
          </g>

          {/* Inner Subtle Counter-Rotating Meridian Ring */}
          <g className="animate-slow-spin-reverse origin-center" style={{ transformBox: "view-box" }}>
            <circle
              cx="300"
              cy="300"
              r="202"
              stroke="#d4aa4f"
              strokeWidth="0.65"
              strokeDasharray="48 16 4 16"
              opacity="0.38"
            />
            <ellipse
              cx="300"
              cy="300"
              rx="202"
              ry="78"
              stroke="#f3d78a"
              strokeWidth="0.55"
              opacity="0.16"
              transform="rotate(-24 300 300)"
            />
          </g>
        </svg>
      </div>

      {/* 5. Sparse Floating Warm Golden Dust Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {GOLD_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#f5dc95]"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              boxShadow: "0 0 8px rgba(243, 215, 138, 0.75)",
              animation: `mote-drift ${mote.duration} ease-in-out ${mote.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* 6. Central Ceremonial Emblem & Regal Typography */}
      <div className="relative z-20 w-full max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center -mt-10 sm:-mt-14">
        {/* Official Inauguration Eyebrow */}
        <div
          className="animate-stage-fade-up inline-flex items-center gap-3 mb-4 sm:mb-5 px-4 py-1.5 rounded-full border border-[#d4aa4f]/30 bg-[#041d19]/50 backdrop-blur-md"
          style={{ animationDelay: "0.05s" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#f3d78a] shadow-[0_0_8px_#f3d78a]" />
          <span
            className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#ecd28e]"
            style={{ fontFamily: "var(--font-cinzel), Georgia, serif" }}
          >
            Official Inaugural Edition
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#f3d78a] shadow-[0_0_8px_#f3d78a]" />
        </div>

        {/* Central Velicham Emblem */}
        <div
          className="animate-stage-fade-up relative flex items-center justify-center mb-2 sm:mb-3"
          style={{ animationDelay: "0.14s" }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full blur-2xl opacity-55 scale-90"
            style={{
              background:
                "radial-gradient(circle, rgba(243, 215, 138, 0.35) 0%, rgba(16, 122, 97, 0.16) 52%, transparent 75%)",
            }}
          />
          <Image
            src="/images/hero/velicham_logo.webp"
            alt="Velicham Logo"
            width={260}
            height={260}
            loading="eager"
            className="relative w-36 sm:w-48 md:w-56 h-auto object-contain select-none drop-shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
            }}
          />
        </div>

        {/* Title: Velicham (Sculpted Antique Gold Serif) */}
        <h1
          className="animate-stage-fade-up text-gold-shimmer text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-bold tracking-[0.02em] select-none leading-[1.06] pb-1 drop-shadow-[0_10px_28px_rgba(0,0,0,0.55)]"
          style={{
            fontFamily: "var(--font-playfair), Georgia, Cambria, serif",
            animationDelay: "0.24s",
          }}
        >
          Velicham
        </h1>

        {/* Ornamental Gold Hairline Divider with Center Diamond */}
        <div
          aria-hidden="true"
          className="animate-stage-fade-up mt-3 sm:mt-4 flex items-center justify-center gap-3 w-full max-w-xs sm:max-w-sm"
          style={{ animationDelay: "0.32s" }}
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#d4aa4f]/65 to-[#f3d78a]" />
          <span className="h-2 w-2 rotate-45 border border-[#f3d78a] bg-[#d4aa4f]/40 shadow-[0_0_10px_rgba(243,215,138,0.6)]" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#d4aa4f]/65 to-[#f3d78a]" />
        </div>

        {/* Tagline: Malayalam Script in Crisp Warm Ivory */}
        <p
          className="animate-stage-fade-up mt-4 sm:mt-5 text-[#f7f2e4] text-lg sm:text-2xl md:text-[1.7rem] font-medium tracking-wide leading-relaxed select-none max-w-2xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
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
          <div className="h-[1px] w-10 sm:w-20 md:w-28 bg-gradient-to-r from-transparent to-[#d4aa4f]/70" />
          <span className="text-[11px] sm:text-xs md:text-sm text-[#e8dfca]/80 tracking-[0.18em] uppercase">
            powered by{" "}
            <strong
              className="font-semibold text-[#f3d78a] tracking-[0.22em]"
              style={{ fontFamily: "var(--font-cinzel), Georgia, serif" }}
            >
              Inline Study Links
            </strong>
          </span>
          <div className="h-[1px] w-10 sm:w-20 md:w-28 bg-gradient-to-l from-transparent to-[#d4aa4f]/70" />
        </div>
      </div>

      {/* 7. Bottom Edge Hairline Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#d4aa4f]/55 to-transparent"
      />
    </section>
  );
}

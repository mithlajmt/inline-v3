"use client";

import React from "react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between bg-[#FAF7F0] pt-20 pb-0">
      {/* 1. Subtle Radial Golden Glow in Center */}
      <div
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="w-[600px] h-[600px] sm:w-[850px] sm:h-[850px] rounded-full bg-gradient-to-b from-[#FDE68A]/35 via-[#FEF3C7]/20 to-transparent blur-3xl transform -translate-y-12" />
      </div>

      {/* 2. Top Corner Fluid Ribbons (Left & Right) */}
      {/* Top Left Ribbon */}
      <div className="pointer-events-none absolute top-0 left-0 z-10 w-44 sm:w-72 md:w-96 aspect-square" aria-hidden="true">
        <svg viewBox="0 0 400 300" fill="none" className="w-full h-full">
          {/* Blue Fluid Wave */}
          <path
            d="M -10 -10 C 120 40 220 120 180 230 C 140 200 60 170 -10 160 Z"
            fill="url(#top-left-blue)"
          />
          {/* Golden Ribbon Accent */}
          <path
            d="M -10 155 C 65 165 145 195 185 225 C 220 125 125 45 -5 -5"
            stroke="url(#gold-grad-1)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M -10 90 C 80 120 130 180 140 240"
            stroke="#FBBF24"
            strokeWidth="2.5"
            strokeDasharray="4 4"
            opacity="0.6"
          />
          <defs>
            <linearGradient id="top-left-blue" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1E3A8A" />
              <stop offset="0.6" stopColor="#2563EB" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient id="gold-grad-1" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D97706" />
              <stop offset="0.5" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#FDE68A" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Top Right Ribbon */}
      <div className="pointer-events-none absolute top-0 right-0 z-10 w-44 sm:w-72 md:w-96 aspect-square" aria-hidden="true">
        <svg viewBox="0 0 400 300" fill="none" className="w-full h-full">
          {/* Blue Fluid Wave */}
          <path
            d="M 410 -10 C 280 40 180 120 220 230 C 260 200 340 170 410 160 Z"
            fill="url(#top-right-blue)"
          />
          {/* Golden Ribbon Accent */}
          <path
            d="M 410 155 C 335 165 255 195 215 225 C 180 125 275 45 405 -5"
            stroke="url(#gold-grad-2)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="top-right-blue" x1="400" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1E3A8A" />
              <stop offset="0.6" stopColor="#2563EB" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient id="gold-grad-2" x1="400" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D97706" />
              <stop offset="0.5" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#FDE68A" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3. Flying Paper Airplane (Top Right with Gentle Floating Animation) */}
      <div className="absolute top-24 sm:top-28 right-8 sm:right-24 md:right-36 lg:right-48 z-20 pointer-events-none">
        <div className="relative group animate-float">
          {/* Dashed trajectory line */}
          <svg
            className="absolute -left-20 -bottom-8 w-24 h-16 pointer-events-none opacity-60"
            viewBox="0 0 100 60"
            fill="none"
          >
            <path
              d="M 5 55 C 35 50 60 40 90 10"
              stroke="#94A3B8"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>

          {/* 3D Paper Airplane SVG */}
          <svg
            className="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28 drop-shadow-md transform -rotate-6"
            viewBox="0 0 140 120"
            fill="none"
          >
            {/* Soft Shadow */}
            <path
              d="M 20 100 L 130 35 L 75 90 Z"
              fill="rgba(15,23,42,0.08)"
              className="blur-[2px]"
            />
            {/* Main Top Body */}
            <polygon
              points="15,40 135,18 70,82"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Under Wing Left Facet */}
            <polygon
              points="15,40 70,82 50,60"
              fill="#E2E8F0"
              stroke="#0F172A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Center Fold / Rudder */}
            <polygon
              points="70,82 135,18 78,88"
              fill="#CBD5E1"
              stroke="#0F172A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Teal/Gold Stripe on Wing (from reference) */}
            <polygon
              points="45,35 75,30 65,55 35,60"
              fill="#0284C7"
              opacity="0.8"
            />
          </svg>
        </div>
      </div>

      {/* 4. Center Brand Emblem & Typography */}
      <div className="relative z-20 w-full max-w-4xl mx-auto px-4 text-center flex flex-col items-center mt-6 sm:mt-8">

        {/* Central Velicham Emblem */}
        <div className="relative flex items-center justify-center mb-1 sm:mb-2">
          <Image
            src="/images/hero/velicham_logo.webp"
            alt="Velicham Logo"
            width={240}
            height={200}
            priority
            className="w-40 sm:w-48 md:w-56 h-auto object-contain select-none"
          />
        </div>

        {/* Title: Velicham */}
        <h1
          className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-[#0B2545] select-none font-serif drop-shadow-xs leading-[1.05]"
          style={{ fontFamily: "'Playfair Display', Georgia, Cambria, serif" }}
        >
          Velicham
        </h1>

        {/* Tagline: Malayalam Script */}
        <p className="mt-3 sm:mt-4 text-slate-800 text-base sm:text-xl md:text-2xl font-bold tracking-wide select-none">
          വിദ്യാഭ്യാസത്തിലൂടെയും കരിയറിലൂടെയും വെളിച്ചത്തിലേക്ക്
        </p>

        {/* Sub-Branding: powered by INLINE STUDY LINKS */}
        <div className="mt-3 sm:mt-4 flex items-center justify-center gap-3 select-none">
          {/* Left Decorative Line */}
          <div className="h-[1.5px] w-12 sm:w-20 md:w-28 bg-gradient-to-r from-transparent via-slate-400 to-slate-700" />

          <span className="text-xs sm:text-sm md:text-base text-slate-700 tracking-wider">
            powered by <strong className="font-extrabold text-[#0B2545] tracking-widest">INLINE STUDY LINKS</strong>
          </span>

          {/* Right Decorative Line */}
          <div className="h-[1.5px] w-12 sm:w-20 md:w-28 bg-gradient-to-l from-transparent via-slate-400 to-slate-700" />
        </div>

      </div>

      {/* 5. Bottom Interactive Elements & Layered Ocean Waves */}
      <div className="relative w-full z-10 mt-auto">

        {/* Left Side: Desktop Antique Globe & Open Study Book */}
        <div className="absolute left-3 sm:left-8 md:left-14 lg:left-20 bottom-12 sm:bottom-16 md:bottom-20 z-30 flex items-end gap-1 sm:gap-2 pointer-events-none">

          {/* Antique Desk Globe SVG */}
          <div className="w-24 sm:w-36 md:w-48 lg:w-56 drop-shadow-xl transform -translate-y-2 hover:scale-105 transition-transform duration-300">
            <svg viewBox="0 0 200 240" fill="none" className="w-full h-auto">
              <defs>
                <radialGradient id="globe-ocean" cx="40%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="50%" stopColor="#0284C7" />
                  <stop offset="100%" stopColor="#0369A1" />
                </radialGradient>
                <linearGradient id="brass-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FDE68A" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#B45309" />
                </linearGradient>
              </defs>

              {/* Brass Base Foot & Turned Stand */}
              <ellipse cx="100" cy="225" rx="36" ry="10" fill="url(#brass-gold)" stroke="#78350F" strokeWidth="2" />
              <ellipse cx="100" cy="220" rx="28" ry="7" fill="#FDE68A" />
              <path d="M 94 220 L 96 185 L 104 185 L 106 220 Z" fill="url(#brass-gold)" stroke="#78350F" strokeWidth="2" />
              <circle cx="100" cy="180" r="8" fill="url(#brass-gold)" stroke="#78350F" strokeWidth="1.8" />

              {/* Brass Meridian Semi-Circle Arc */}
              <path
                d="M 100 25 C 45 25 20 70 20 120 C 20 170 45 210 100 215"
                fill="none"
                stroke="url(#brass-gold)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 100 25 C 45 25 20 70 20 120 C 20 170 45 210 100 215"
                fill="none"
                stroke="#78350F"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Top and Bottom Axis Finials */}
              <circle cx="100" cy="25" r="5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
              <circle cx="100" cy="215" r="5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />

              {/* Globe Sphere with Deep Ocean */}
              <circle
                cx="108"
                cy="120"
                r="64"
                fill="url(#globe-ocean)"
                stroke="#0F172A"
                strokeWidth="2.5"
              />

              {/* Continents / Landmasses (Stylized Vector Silhouettes) */}
              <g fill="#FFFFFF" opacity="0.95" stroke="#E2E8F0" strokeWidth="0.5">
                {/* Europe / Asia */}
                <path d="M 95 80 C 110 75 125 78 140 85 C 145 92 135 105 120 108 C 115 115 100 120 90 105 C 85 95 90 85 95 80 Z" />
                {/* Africa */}
                <path d="M 88 115 C 105 112 118 125 115 145 C 110 160 98 168 92 155 C 85 145 80 130 88 115 Z" />
                {/* Americas Outline */}
                <path d="M 55 90 C 65 92 70 105 65 120 C 60 135 72 150 68 165 C 60 160 55 145 52 130 C 50 110 52 95 55 90 Z" />
                {/* Islands */}
                <circle cx="135" cy="130" r="3" />
                <circle cx="145" cy="140" r="4" />
                <circle cx="120" cy="70" r="2.5" />
              </g>

              {/* Globe Specular Glare */}
              <ellipse
                cx="85"
                cy="95"
                rx="42"
                ry="30"
                fill="white"
                opacity="0.18"
                transform="rotate(-25 85 95)"
              />
            </svg>
          </div>

          {/* Open Study Book SVG */}
          <div className="w-24 sm:w-36 md:w-44 lg:w-52 drop-shadow-xl transform translate-x-[-12px] sm:translate-x-[-20px] translate-y-3 hover:scale-105 transition-transform duration-300">
            <svg viewBox="0 0 200 120" fill="none" className="w-full h-auto">
              {/* Hardcover Outer Binding Shadow */}
              <path
                d="M 10 90 C 55 92 90 98 100 108 C 110 98 145 92 190 90 L 195 98 C 150 100 110 108 100 116 C 90 108 50 100 5 98 Z"
                fill="#1E293B"
              />

              {/* Fanned Book Pages Block */}
              <path
                d="M 12 85 C 55 87 90 92 100 102 C 110 92 145 87 188 85 L 188 92 C 145 94 110 98 100 108 C 90 98 55 94 12 92 Z"
                fill="#FDE68A"
                stroke="#D97706"
                strokeWidth="1"
              />

              {/* Left Open Page */}
              <path
                d="M 100 102 C 88 90 50 82 12 85 L 16 35 C 52 32 88 40 100 52 Z"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Right Open Page */}
              <path
                d="M 100 102 C 112 90 150 82 188 85 L 184 35 C 148 32 112 40 100 52 Z"
                fill="#F8FAFC"
                stroke="#0F172A"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Page Spine Crease Line */}
              <line x1="100" y1="52" x2="100" y2="102" stroke="#64748B" strokeWidth="2" />

              {/* Left Page Text Lines */}
              {[46, 54, 62, 70, 78].map((y, i) => (
                <line
                  key={`left-${i}`}
                  x1="30"
                  y1={y}
                  x2={86}
                  y2={y + 3}
                  stroke="#94A3B8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ))}

              {/* Right Page Text Lines */}
              {[46, 54, 62, 70, 78].map((y, i) => (
                <line
                  key={`right-${i}`}
                  x1="114"
                  y1={y + 3}
                  x2={170}
                  y2={y}
                  stroke="#94A3B8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </div>

        </div>

        {/* Right Side: Leaning Stack of Colorful Library Books */}
        <div className="absolute right-2 sm:right-6 md:right-12 lg:right-16 bottom-12 sm:bottom-14 md:bottom-16 z-30 pointer-events-none hover:scale-105 transition-transform duration-300">
          <div className="w-32 sm:w-48 md:w-64 lg:w-72 drop-shadow-2xl">
            <svg viewBox="0 0 280 220" fill="none" className="w-full h-auto">

              {/* Book 1 (Leftmost): Dark Teal Leaning */}
              <g transform="matrix(0.97 -0.22 0.22 0.97 10 40)">
                <rect x="10" y="20" width="22" height="150" rx="3" fill="#0D5C75" stroke="#042F2E" strokeWidth="2" />
                <rect x="10" y="28" width="22" height="5" fill="#FBBF24" />
                <rect x="10" y="152" width="22" height="5" fill="#FBBF24" />
                <line x1="21" y1="45" x2="21" y2="140" stroke="#155E75" strokeWidth="2" strokeDasharray="3 3" />
              </g>

              {/* Book 2: Golden Yellow */}
              <g transform="matrix(0.98 -0.18 0.18 0.98 38 32)">
                <rect x="10" y="15" width="24" height="155" rx="3" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
                <circle cx="22" cy="40" r="5" fill="#FEF3C7" stroke="#78350F" strokeWidth="1" />
                <rect x="10" y="150" width="24" height="6" fill="#B45309" />
              </g>

              {/* Book 3: Vibrant Royal Blue */}
              <g transform="matrix(0.99 -0.12 0.12 0.99 70 20)">
                <rect x="10" y="10" width="20" height="165" rx="3" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
                <rect x="10" y="22" width="20" height="4" fill="#93C5FD" />
                <rect x="10" y="30" width="20" height="4" fill="#93C5FD" />
                <rect x="10" y="160" width="20" height="4" fill="#93C5FD" />
              </g>

              {/* Book 4: Regal Purple */}
              <g transform="matrix(0.99 -0.06 0.06 0.99 100 10)">
                <rect x="10" y="8" width="22" height="170" rx="3" fill="#9333EA" stroke="#581C87" strokeWidth="2" />
                <rect x="10" y="24" width="22" height="6" fill="#FDE68A" />
                <rect x="10" y="162" width="22" height="6" fill="#FDE68A" />
              </g>

              {/* Book 5: Emerald / Forest Green */}
              <g transform="matrix(1 0 0 1 132 5)">
                <rect x="10" y="5" width="26" height="175" rx="3" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
                <ellipse cx="23" cy="42" rx="7" ry="5" fill="#BBF7D0" stroke="#14532D" strokeWidth="1" />
                <rect x="10" y="165" width="26" height="5" fill="#FBBF24" />
              </g>

              {/* Book 6: Deep Ocean Cyan */}
              <g transform="matrix(1 0 0 1 166 2)">
                <rect x="10" y="8" width="22" height="172" rx="3" fill="#0891B2" stroke="#164E63" strokeWidth="2" />
                <line x1="21" y1="20" x2="21" y2="160" stroke="#67E8F9" strokeWidth="2" />
                <rect x="10" y="165" width="22" height="5" fill="#F59E0B" />
              </g>

              {/* Book 7 (Rightmost): Vibrant Orange/Amber */}
              <g transform="matrix(1 0 0 1 196 0)">
                <rect x="10" y="12" width="28" height="168" rx="3" fill="#EA580C" stroke="#7C2D12" strokeWidth="2" />
                <rect x="10" y="26" width="28" height="6" fill="#FEF08A" />
                <rect x="10" y="165" width="28" height="6" fill="#FEF08A" />
              </g>

            </svg>
          </div>
        </div>

        {/* Dynamic Multi-Layered Ocean Wave Base with Gold Ribbons */}
        <div className="w-full relative z-20">
          <svg
            viewBox="0 0 1440 180"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-24 sm:h-32 md:h-44 block"
          >
            <defs>
              <linearGradient id="wave-back" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E40AF" />
                <stop offset="50%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>

              <linearGradient id="wave-mid" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1D4ED8" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1E40AF" />
              </linearGradient>

              <linearGradient id="wave-front" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E3A8A" />
                <stop offset="50%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#172554" />
              </linearGradient>

              <linearGradient id="gold-ribbon" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="50%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>

            {/* Layer 1: Back Deep Blue Swell */}
            <path
              d="M 0 60 C 240 120 480 30 720 75 C 960 120 1200 40 1440 80 L 1440 180 L 0 180 Z"
              fill="url(#wave-back)"
              opacity="0.85"
            />

            {/* Golden Ribbon Line 1 */}
            <path
              d="M 0 60 C 240 120 480 30 720 75 C 960 120 1200 40 1440 80"
              stroke="url(#gold-ribbon)"
              strokeWidth="2.5"
              fill="none"
              opacity="0.75"
            />

            {/* Layer 2: Middle Vibrant Blue Crest */}
            <path
              d="M 0 100 C 320 40 640 130 960 65 C 1200 20 1340 70 1440 50 L 1440 180 L 0 180 Z"
              fill="url(#wave-mid)"
              opacity="0.9"
            />

            {/* Golden Ribbon Line 2 (Flowing Accent) */}
            <path
              d="M 0 100 C 320 40 640 130 960 65 C 1200 20 1340 70 1440 50"
              stroke="#FDE68A"
              strokeWidth="3.5"
              fill="none"
            />

            {/* Layer 3: Foreground Dynamic Wave */}
            <path
              d="M 0 130 C 360 85 720 145 1080 95 C 1260 70 1380 110 1440 100 L 1440 180 L 0 180 Z"
              fill="url(#wave-front)"
            />

            {/* Subtle White Highlights on Wave Ridge */}
            <path
              d="M 120 125 C 280 95 480 105 600 130"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 850 115 C 1000 80 1200 90 1320 105"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>

      </div>

    </section>
  );
}

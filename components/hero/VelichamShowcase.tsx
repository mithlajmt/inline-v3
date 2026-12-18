"use client";

import React, { useState } from "react";
import { Moon, Sun } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/hero/HeroSection";

export type HeroTheme = "light" | "dark";

export default function VelichamShowcase() {
  const [theme, setTheme] = useState<HeroTheme>("light");
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen flex flex-col relative transition-colors duration-500 ${
        isDark
          ? "bg-[#031917] text-[#f7f2e4] selection:bg-[#d4aa4f]/35 selection:text-[#fff6d9]"
          : "bg-[#f7fafe] text-[var(--color-text-primary)] selection:bg-[#3274b5]/20 selection:text-[#0b2545]"
      }`}
    >
      <Navbar theme={theme} />

      <main className="flex-1 flex flex-col">
        <HeroSection theme={theme} />
      </main>

      {/* Temporary Preview Toggle: Light (White & Blue) vs Dark (Emerald & Gold) */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
        <div
          role="group"
          aria-label="Preview hero theme"
          className={`inline-flex items-center gap-1 p-1 rounded-full backdrop-blur-xl transition-all duration-300 ${
            isDark
              ? "bg-[#041d19]/80 border border-[#d4aa4f]/35 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
              : "bg-white/85 border border-[#3274b5]/25 shadow-[0_10px_30px_rgba(11,37,69,0.14)]"
          }`}
        >
          <button
            type="button"
            onClick={() => setTheme("light")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              !isDark
                ? "bg-[#0b2545] text-white shadow-sm"
                : "text-[#e4e1d6]/75 hover:text-[#f7e2a8]"
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Light</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              isDark
                ? "bg-gradient-to-r from-[#c89b3c] to-[#edd07c] text-[#041d19] shadow-sm"
                : "text-slate-600 hover:text-[#0b2545]"
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Dark</span>
          </button>
        </div>
      </div>
    </div>
  );
}

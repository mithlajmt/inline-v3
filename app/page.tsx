import React from "react";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/hero/HeroSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7fafe] text-[var(--color-text-primary)] relative selection:bg-[#3274b5]/20 selection:text-[#0b2545]">
      {/* Header Navigation Bar */}
      <Navbar />

      {/* Main Content Area - Step 1: Hero Section */}
      <main className="flex-1 flex flex-col">
        <HeroSection />
      </main>
    </div>
  );
}

import React from "react";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/hero/HeroSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-page)] text-[var(--color-text-primary)] relative selection:bg-blue-600 selection:text-white">
      {/* Header Navigation Bar */}
      <Navbar />

      {/* Main Content Area - Step 1: Hero Section */}
      <main className="flex-1 flex flex-col">
        <HeroSection />
      </main>
    </div>
  );
}

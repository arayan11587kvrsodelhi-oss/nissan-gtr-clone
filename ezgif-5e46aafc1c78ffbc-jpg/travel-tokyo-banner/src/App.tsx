import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { PopularTours } from './components/PopularTours';
import { VideoSection } from './components/VideoSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeNav, setActiveNav] = useState('home');

  return (
    <div className="min-h-screen bg-black text-white font-['DM_Sans'] antialiased selection:bg-white selection:text-black">
      {/* Top Header */}
      <Header activeNav={activeNav} setActiveNav={setActiveNav} />

      {/* Main Container */}
      <main className="w-full bg-black">
        {/* Hero Section - VISIT TOKYO */}
        <HeroBanner />

        {/* Section 2 - ПОПУЛЯРНЫЕ ТУРЫ */}
        <PopularTours />

        {/* Section 3 - TRAVEL AND INSPIRE YOUR LIFE */}
        <VideoSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

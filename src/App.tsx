import React, { useState } from 'react';
import { OpeningLoader } from './components/OpeningLoader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EditorialAbout } from './components/EditorialAbout';
import { TechnicalArsenal } from './components/TechnicalArsenal';
import { HowIWork } from './components/HowIWork';
import { ProjectShowcase } from './components/ProjectShowcase';
import { JourneyAndCertifications } from './components/JourneyAndCertifications';
import { Philosophy } from './components/Philosophy';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-zinc-100 selection:bg-[#ff4d00] selection:text-black">
      {/* Subtle Grain Overlay for Editorial Texture */}
      <div className="grain-overlay" />

      {/* Custom Precision Physics Cursor */}
      <CustomCursor />

      {/* Cinematic Opening Loader */}
      {loading && <OpeningLoader onComplete={() => setLoading(false)} />}

      {/* Main Experience Flow */}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {/* Navigation Bar */}
        <Navbar onContactClick={() => setIsContactOpen(true)} />

        {/* Hero Section */}
        <Hero onContactClick={() => setIsContactOpen(true)} />

        {/* Editorial Statement & Thumbnail Ribbon */}
        <EditorialAbout />

        {/* Technical Arsenal (02/06 What I Offer) */}
        <TechnicalArsenal />

        {/* How I Work: 4-Stage Systematic Pipeline */}
        <HowIWork />

        {/* Selected Works: MRPL & Financial Agent Interactive Case Studies */}
        <ProjectShowcase />

        {/* Journey: VNR VJIET & Verified AI Certifications */}
        <JourneyAndCertifications />

        {/* Engineering Philosophy & Creed */}
        <Philosophy />

        {/* Final Experience & Massive Condensed Footer */}
        <Footer onContactClick={() => setIsContactOpen(true)} />

        {/* Interactive Direct Contact Modal */}
        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </div>
    </div>
  );
};

export default App;

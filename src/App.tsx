import React, { useState } from 'react';
import { OpeningLoader } from './components/OpeningLoader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EditorialAbout } from './components/EditorialAbout';
import { EngineeringConstellation } from './components/EngineeringConstellation';
import { DsaArena } from './components/DsaArena';
import { TechnicalArsenal } from './components/TechnicalArsenal';
import { HowIWork } from './components/HowIWork';
import { ProjectShowcase } from './components/ProjectShowcase';
import { JourneyAndCertifications } from './components/JourneyAndCertifications';
import { GithubUniverse } from './components/GithubUniverse';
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

      {/* Custom Precision Physics Cursor 2.0 */}
      <CustomCursor />

      {/* Cinematic Opening Loader */}
      {loading && <OpeningLoader onComplete={() => setLoading(false)} />}

      {/* Main Experience Flow */}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {/* Navigation Bar 2.0 with Active Section Tracking */}
        <Navbar onContactClick={() => setIsContactOpen(true)} />

        {/* Hero Section 2.0 (Cinematic 6-Frame Reveal) */}
        <Hero onContactClick={() => setIsContactOpen(true)} />

        {/* 01 / ABOUT 2.0 (Editorial Statement, Timeline & Interests) */}
        <EditorialAbout />

        {/* 02 / ENGINEERING CONSTELLATION (Interactive 3D Technology Topology) */}
        <EngineeringConstellation />

        {/* 03 / DSA ARENA (Competitive Programming & Algorithmic Analytics) */}
        <DsaArena />

        {/* Technical Arsenal (02 / 06 What I Offer) */}
        <TechnicalArsenal />

        {/* Systematic Methodology: How I Work (4-Step Pipeline) */}
        <HowIWork />

        {/* 04 / PROJECTS: Project Laboratory 2.0 (Deep Interactive Case Studies & Simulators) */}
        <ProjectShowcase />

        {/* 05 / EXPERIENCE: Academic Journey (VNR VJIET) & Verified Certifications */}
        <JourneyAndCertifications />

        {/* 06 / GITHUB UNIVERSE (Live Repository Telemetry & Activity Heatmap) */}
        <GithubUniverse />

        {/* Engineering Philosophy & Creed */}
        <Philosophy />

        {/* 07 / CONTACT & FINALE: Mega Footer with Watermark */}
        <Footer onContactClick={() => setIsContactOpen(true)} />

        {/* Direct Contact Modal */}
        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </div>
    </div>
  );
};

export default App;

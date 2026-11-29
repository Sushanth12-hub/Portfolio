import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ThreeCanvas } from './ThreeCanvas';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { sound } from '../utils/audio';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  return (
    <section className="relative min-h-[100svh] pt-24 pb-12 flex flex-col justify-between overflow-hidden bg-[#0a0a0a]">
      {/* Background 3D WebGL Canvas Layer (Positioned behind with mouse parallax) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-45">
        <ThreeCanvas className="w-full h-full pointer-events-auto" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0" />

      {/* Main Composition Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 flex-1 flex flex-col justify-between">
        
        {/* Top Metadata Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-b border-white/10 pb-4 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff4d00]" />
            <span className="text-zinc-200 uppercase font-semibold">SOFTWARE ENGINEERING × AI SYSTEMS</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-[#ff4d00]" />
              <span>HYDERABAD, INDIA</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-zinc-500">
              <Terminal className="w-3.5 h-3.5 text-zinc-400" />
              <span>VNR VJIET CSE // 2025–2029</span>
            </div>
          </div>
        </div>

        {/* Central Asymmetric Hero Composition (Matteo Backer Signature Architecture) */}
        <div className="my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Bold Orange Statement Box + Oversized Headline */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Vivid Orange Block with Massive Typography */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-[#ff4d00] p-6 md:p-10 rounded-sm shadow-[0_20px_50px_rgba(255,77,0,0.25)] overflow-hidden"
            >
              {/* Architectural grid lines inside orange box */}
              <div className="absolute top-0 right-0 w-32 h-32 border-b border-l border-black/15 pointer-events-none" />
              <div className="flex items-center justify-between mb-2 text-black/80 font-mono text-xs uppercase tracking-widest font-bold">
                <span>PORTFOLIO // VOLUME 01</span>
                <span>[SR-2026]</span>
              </div>

              {/* Massive Condensed Headline */}
              <h1 className="font-headline text-[17vw] sm:text-[14vw] lg:text-[7.5rem] leading-[0.88] text-black tracking-tight select-none font-black">
                SUSHANTH<br />
                REDDY
              </h1>

              {/* Mission Statement inside block */}
              <p className="mt-6 max-w-xl text-black font-space text-sm md:text-base leading-relaxed font-semibold">
                Bringing ideas to life through deterministic AI workflows, telemetry-driven architectures, and high-performance digital engineering.
              </p>

              {/* Social and Quick Trigger Bar */}
              <div className="mt-8 pt-6 border-t border-black/20 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-black">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => sound.playHover()}
                    className="p-2.5 rounded-full bg-black text-[#ff4d00] hover:scale-110 transition-transform"
                    title="GitHub Profile"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => sound.playHover()}
                    className="p-2.5 rounded-full bg-black text-[#ff4d00] hover:scale-110 transition-transform"
                    title="LinkedIn Profile"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    onMouseEnter={() => sound.playHover()}
                    className="p-2.5 rounded-full bg-black text-[#ff4d00] hover:scale-110 transition-transform"
                    title="Direct Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>

                <button
                  onClick={() => {
                    sound.playClick();
                    onContactClick();
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className="flex items-center gap-2 px-5 py-2.5 bg-black text-white hover:bg-zinc-900 font-space font-bold text-xs uppercase tracking-wider rounded-sm transition-all shadow-md group cursor-pointer"
                >
                  <span>START A PROJECT</span>
                  <span className="w-5 h-5 rounded-full bg-[#ff4d00] text-black flex items-center justify-center font-bold text-xs transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </motion.div>

            {/* Bottom Quick Metric Ticker */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {PERSONAL_INFO.stats.map((stat, i) => (
                <div
                  key={i}
                  className="p-3 bg-zinc-950/80 border border-white/10 rounded-sm backdrop-blur-sm"
                >
                  <div className="font-headline text-2xl text-[#ff4d00]">{stat.value}</div>
                  <div className="text-[11px] font-space font-semibold text-zinc-200 uppercase">{stat.label}</div>
                  <div className="text-[9px] font-mono text-zinc-500">{stat.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: High-Contrast Photograph + Editorial Services Box */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Photograph Container with Mask & Rim Light */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[4/5] max-h-[520px] rounded-sm overflow-hidden bg-gradient-to-b from-zinc-900 to-black border border-white/15 group shadow-2xl"
            >
              <img
                src="/assets/sushanth_profile.png"
                alt="Sangidi Sai Sushanth Reddy"
                className="w-full h-full object-cover object-center filter grayscale contrast-125 transition-all duration-700 group-hover:scale-105"
              />

              {/* Vignette & Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff4d00]/10 via-transparent to-transparent mix-blend-screen pointer-events-none" />

              {/* Floating Badge in Portrait */}
              <div className="absolute top-4 right-4 z-20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#ff4d00]/50 text-[10px] font-mono uppercase tracking-wider text-[#ff4d00]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d00] animate-ping" />
                  AUTHENTIC IDENTITY
                </span>
              </div>

              {/* Bottom Portrait Caption */}
              <div className="absolute bottom-4 left-4 right-4 z-20 p-3 bg-black/75 backdrop-blur-md border border-white/10 rounded-sm">
                <div className="font-headline text-lg tracking-wide text-white">
                  SANGIDI SAI SUSHANTH REDDY
                </div>
                <div className="text-xs font-mono text-zinc-400">
                  VNR VJIET • Computer Science Engineering
                </div>
              </div>
            </motion.div>

            {/* Editorial Specialties List (Styled like Matteo Backer right column) */}
            <div className="p-5 bg-zinc-950/90 border border-white/10 rounded-sm">
              <div className="text-xs font-mono text-[#ff4d00] uppercase tracking-widest font-bold mb-3 flex items-center gap-2">
                <span>• SPECIALTIES & FOCUS</span>
              </div>
              <ul className="space-y-2 text-sm font-space text-zinc-300">
                <li className="flex items-center justify-between border-b border-white/5 pb-1.5">
                  <span className="font-semibold text-white">Autonomous AI Agents & Workflows</span>
                  <span className="text-xs font-mono text-[#ff4d00]">OpenAI Certified</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-1.5">
                  <span className="font-semibold text-white">Industrial SCADA & Telemetry</span>
                  <span className="text-xs font-mono text-zinc-400">MRPL Refinery</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-1.5">
                  <span className="font-semibold text-white">Deterministic Cash-Flow Engines</span>
                  <span className="text-xs font-mono text-[#ff4d00]">90-Day Cockpit</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-semibold text-white">Full-Stack React + FastAPI</span>
                  <span className="text-xs font-mono text-zinc-400">Production Grade</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* Bottom Bar: Scroll Indicator */}
        <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-500 uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <span className="animate-bounce text-[#ff4d00]">↓</span>
            <span>EXPLORE CURATED WORK & EVIDENCE</span>
          </div>
          <div>SCROLL TO ADVANCE</div>
        </div>

      </div>
    </section>
  );
};

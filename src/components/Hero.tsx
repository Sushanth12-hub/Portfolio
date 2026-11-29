import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Terminal, Activity, Sparkles, ChevronDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ThreeCanvas } from './ThreeCanvas';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { sound } from '../utils/audio';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  const [initStage, setInitStage] = useState<number>(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });

  // 6-Frame Cinematic Initialization Sequence
  useEffect(() => {
    const timers = [
      setTimeout(() => setInitStage(2), 200),  // Frame 2: System init indicator
      setTimeout(() => setInitStage(3), 500),  // Frame 3: Name emerges
      setTimeout(() => setInitStage(4), 850),  // Frame 4: Specialization & Identity
      setTimeout(() => setInitStage(5), 1150), // Frame 5: 3D sculpture depth & lighting
      setTimeout(() => setInitStage(6), 1400), // Frame 6: Settle complete composition
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  // Parallax Depth tracking
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseParallax({ x, y });
  };

  const nameLettersFirst = 'SUSHANTH'.split('');
  const nameLettersLast = 'REDDY'.split('');

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] pt-24 pb-12 flex flex-col justify-between overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background 3D WebGL Canvas Layer with Parallax Depth */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: initStage >= 5 ? 0.55 : 0.1,
          scale: initStage >= 5 ? 1 : 0.95,
          x: mouseParallax.x * -25,
          y: mouseParallax.y * -25
        }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <ThreeCanvas className="w-full h-full pointer-events-auto" />
      </motion.div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0" />

      {/* Main Composition Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-8 flex-1 flex flex-col justify-between">
        
        {/* FRAME 2: System Initialization Indicator & Header Row */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: initStage >= 2 ? 1 : 0, y: initStage >= 2 ? 0 : -10 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 pt-4 border-b border-white/10 pb-4 text-xs font-mono text-zinc-400"
        >
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d00] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff4d00]"></span>
            </span>
            <span className="text-zinc-200 uppercase font-semibold">
              ENGINEERING UNIVERSE 2.0 // AUTONOMOUS SYSTEMS & CS
            </span>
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
            <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-sm bg-white/5 border border-white/10 text-[#ff4d00]">
              <Activity className="w-3 h-3" />
              <span>STATUS: NOMINAL</span>
            </div>
          </div>
        </motion.div>

        {/* Central Asymmetric Hero Composition (Hero 2.0) */}
        <div className="my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Bold Orange Statement Box + Staggered Name Reveal */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Vivid Orange Block with Giant Condensed Typography */}
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.98 }}
              animate={{
                opacity: initStage >= 3 ? 1 : 0,
                y: initStage >= 3 ? 0 : 35,
                scale: 1,
                rotateX: mouseParallax.y * -4,
                rotateY: mouseParallax.x * 4
              }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              className="relative bg-[#ff4d00] p-6 md:p-10 rounded-sm shadow-[0_25px_60px_rgba(255,77,0,0.3)] overflow-hidden"
            >
              {/* Architectural grid corner indicators */}
              <div className="absolute top-0 right-0 w-32 h-32 border-b border-l border-black/15 pointer-events-none" />
              <div className="flex items-center justify-between mb-2 text-black/80 font-mono text-xs uppercase tracking-widest font-bold">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  PORTFOLIO 2.0 // VOLUME 02
                </span>
                <span>[SR-HYD-2026]</span>
              </div>

              {/* FRAME 3: Staggered Split-Text Name Reveal */}
              <h1 className="font-headline text-[16vw] sm:text-[13vw] lg:text-[7.2rem] leading-[0.86] text-black tracking-tight select-none font-black flex flex-col">
                <span className="inline-flex overflow-hidden">
                  {nameLettersFirst.map((char, index) => (
                    <motion.span
                      key={index}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: initStage >= 3 ? 0 : '100%', opacity: initStage >= 3 ? 1 : 0 }}
                      transition={{ duration: 0.6, delay: index * 0.035, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block hover:scale-105 transition-transform"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
                <span className="inline-flex overflow-hidden">
                  {nameLettersLast.map((char, index) => (
                    <motion.span
                      key={index}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: initStage >= 3 ? 0 : '100%', opacity: initStage >= 3 ? 1 : 0 }}
                      transition={{ duration: 0.6, delay: 0.2 + index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block hover:scale-105 transition-transform"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </h1>

              {/* FRAME 4: Specialization & Mission Statement */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: initStage >= 4 ? 1 : 0, y: initStage >= 4 ? 0 : 15 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-6 max-w-xl text-black font-space text-sm md:text-base leading-relaxed font-semibold"
              >
                Engineering autonomous AI workflows, industrial telemetry architectures, and deterministic decision systems at the intersection of computer science and real-world impact.
              </motion.p>

              {/* Social and Magnetic Trigger Bar */}
              <div className="mt-8 pt-6 border-t border-black/20 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-black">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => sound.playHover()}
                    className="p-2.5 rounded-full bg-black text-[#ff4d00] hover:scale-115 transition-transform shadow-md"
                    title="GitHub Profile"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => sound.playHover()}
                    className="p-2.5 rounded-full bg-black text-[#ff4d00] hover:scale-115 transition-transform shadow-md"
                    title="LinkedIn Profile"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    onMouseEnter={() => sound.playHover()}
                    className="p-2.5 rounded-full bg-black text-[#ff4d00] hover:scale-115 transition-transform shadow-md"
                    title="Direct Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>

                {/* Magnetic CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    sound.playClick();
                    onContactClick();
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className="flex items-center gap-2 px-5 py-2.5 bg-black text-white hover:bg-zinc-900 font-space font-bold text-xs uppercase tracking-wider rounded-sm transition-all shadow-xl group cursor-pointer"
                >
                  <span>START A PROJECT</span>
                  <span className="w-5 h-5 rounded-full bg-[#ff4d00] text-black flex items-center justify-center font-bold text-xs transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </motion.button>
              </div>
            </motion.div>

            {/* Quick Metrics Ticker */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: initStage >= 5 ? 1 : 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
            >
              {PERSONAL_INFO.stats.map((stat, i) => (
                <div
                  key={i}
                  className="p-3 bg-zinc-950/80 border border-white/10 rounded-sm backdrop-blur-sm hover:border-[#ff4d00]/40 transition-colors"
                >
                  <div className="font-headline text-2xl text-[#ff4d00]">{stat.value}</div>
                  <div className="text-[11px] font-space font-semibold text-zinc-200 uppercase">{stat.label}</div>
                  <div className="text-[9px] font-mono text-zinc-500">{stat.note}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: High-Contrast Photograph with Rim Light & Specialty Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Portrait Card with 3D Mouse Parallax */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{
                opacity: initStage >= 4 ? 1 : 0,
                scale: initStage >= 4 ? 1 : 0.94,
                x: mouseParallax.x * 12,
                y: mouseParallax.y * 12
              }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] max-h-[500px] rounded-sm overflow-hidden bg-gradient-to-b from-zinc-900 to-black border border-white/15 group shadow-2xl"
            >
              <img
                src="/assets/sushanth_profile.png"
                alt="Sangidi Sai Sushanth Reddy"
                className="w-full h-full object-cover object-center filter grayscale contrast-125 transition-all duration-700 group-hover:scale-105"
              />

              {/* Ambient lighting overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff4d00]/15 via-transparent to-transparent mix-blend-screen pointer-events-none" />

              {/* Floating verified badge */}
              <div className="absolute top-4 right-4 z-20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-[#ff4d00]/50 text-[10px] font-mono uppercase tracking-wider text-[#ff4d00]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d00] animate-ping" />
                  AUTHENTIC IDENTITY
                </span>
              </div>

              {/* Bottom Portrait Caption */}
              <div className="absolute bottom-4 left-4 right-4 z-20 p-3 bg-black/80 backdrop-blur-md border border-white/10 rounded-sm">
                <div className="font-headline text-lg tracking-wide text-white">
                  SANGIDI SAI SUSHANTH REDDY
                </div>
                <div className="text-xs font-mono text-zinc-400">
                  VNR VJIET • Computer Science Engineering (2025–2029)
                </div>
              </div>
            </motion.div>

            {/* Editorial Specialties Box */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: initStage >= 5 ? 1 : 0, y: initStage >= 5 ? 0 : 15 }}
              transition={{ duration: 0.6 }}
              className="p-5 bg-zinc-950/90 border border-white/10 rounded-sm"
            >
              <div className="text-xs font-mono text-[#ff4d00] uppercase tracking-widest font-bold mb-3 flex items-center justify-between">
                <span>• SPECIALTIES & SYSTEMS</span>
                <span className="text-[10px] text-zinc-500 font-mono">PORTFOLIO 2.0</span>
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
                  <span className="font-semibold text-white">Competitive Programming & DSA</span>
                  <span className="text-xs font-mono text-zinc-400">500+ Solved</span>
                </li>
              </ul>
            </motion.div>

          </div>

        </div>

        {/* FRAME 6: Bottom Scroll Invitation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: initStage >= 6 ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-500 uppercase tracking-widest"
        >
          <div className="flex items-center gap-2">
            <ChevronDown className="w-4 h-4 text-[#ff4d00] animate-bounce" />
            <span>EXPLORE INTERACTIVE 3D CONSTELLATION & DSA ARENA</span>
          </div>
          <div>SCROLL TO ADVANCE // 2026</div>
        </motion.div>

      </div>
    </section>
  );
};

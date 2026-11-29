import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail, Phone, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { sound } from '../utils/audio';

interface FooterProps {
  onContactClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onContactClick }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = (e: React.MouseEvent) => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    sound.playChime();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 40,
      spread: 45,
      origin: { x, y },
      colors: ['#ff4d00', '#ffffff'],
      disableForReducedMotion: true
    });

    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 relative overflow-hidden pt-20">
      
      {/* Upper Section: "LET'S BRING YOUR IDEAS TO LIFE" Editorial Card */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-20">
        <div className="bg-zinc-100 text-black p-8 sm:p-14 lg:p-20 rounded-sm shadow-2xl relative overflow-hidden flex flex-col items-center text-center">
          
          <div className="flex items-center gap-2 text-xs font-mono text-[#ff4d00] uppercase tracking-widest font-bold mb-4">
            <span className="w-2 h-2 rounded-full bg-[#ff4d00]" />
            <span>LET'S WORK TOGETHER</span>
          </div>

          <h2 className="font-headline text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] mb-6 max-w-4xl font-black">
            LET’S BRING YOUR IDEAS TO LIFE.
          </h2>

          <p className="max-w-xl text-zinc-700 font-space text-sm sm:text-base leading-relaxed mb-8">
            Available for software engineering roles, high-impact AI research collaborations, and mission-critical production systems.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                sound.playClick();
                onContactClick();
              }}
              onMouseEnter={() => sound.playHover()}
              className="px-6 py-3.5 bg-[#ff4d00] hover:bg-[#ff661a] text-black font-space font-bold text-xs uppercase tracking-wider rounded-sm transition-all shadow-[0_10px_25px_rgba(255,77,0,0.35)] flex items-center gap-2 cursor-pointer"
            >
              <span>SEND A MESSAGE</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={copyEmail}
              onMouseEnter={() => sound.playHover()}
              className="px-6 py-3.5 bg-black hover:bg-zinc-800 text-white font-space font-bold text-xs uppercase tracking-wider rounded-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#ff4d00]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'EMAIL COPIED!' : 'COPY EMAIL'}</span>
            </button>
          </div>

          {/* Quick Contact Micro-Details */}
          <div className="mt-10 pt-6 border-t border-black/10 w-full max-w-2xl flex flex-wrap items-center justify-between text-xs font-mono text-zinc-600 gap-4">
            <div className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#ff4d00]" />
              <span>{PERSONAL_INFO.email}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#ff4d00]" />
              <span>{PERSONAL_INFO.phone}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#ff4d00]" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Section: Matteo Backer Signature Orange Footer with Portrait & Massive Typography */}
      <div className="bg-[#ff4d00] text-black pt-12 pb-8 px-4 md:px-8 relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto">
          {/* Top metadata & Social Navigation */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-black/20 text-xs font-mono uppercase tracking-wider">
            
            {/* Small portrait cutout and name */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-sm overflow-hidden bg-black border border-black/30">
                <img
                  src="/assets/sushanth_profile.png"
                  alt="Sushanth Reddy"
                  className="w-full h-full object-cover filter grayscale contrast-125"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-headline text-lg tracking-wide text-black">
                  SANGIDI SAI SUSHANTH REDDY
                </span>
                <span className="text-[10px] text-black/75">
                  HYDERABAD, INDIA • B.TECH CSE (VNR VJIET)
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex items-center gap-6 font-bold">
              <a href="#" className="hover:underline">TOP</a>
              <a href="#about" className="hover:underline">ABOUT</a>
              <a href="#arsenal" className="hover:underline">SERVICES</a>
              <a href="#works" className="hover:underline">PROJECTS</a>
              <a href="#journey" className="hover:underline">AWARDS</a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform"
                title="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* MASSIVE CONDENSED WATERMARK FOOTER (Matteo Backer Signature) */}
          <div className="py-6 overflow-hidden select-none text-center">
            <h1 className="font-headline text-[13.5vw] leading-[0.82] tracking-tighter text-black font-black whitespace-nowrap">
              SUSHANTH REDDY
            </h1>
          </div>

          {/* Bottom Copyright & Protocol Note */}
          <div className="pt-4 border-t border-black/20 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-black/80 gap-2">
            <div>
              © {new Date().getFullYear()} SANGIDI SAI SUSHANTH REDDY. ALL RIGHTS RESERVED.
            </div>
            <div>
              DESIGNED WITH VIVID ART DIRECTION & THREE.JS
            </div>
          </div>
        </div>

      </div>

    </footer>
  );
};

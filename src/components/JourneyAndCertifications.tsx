import React from 'react';
import { Award, GraduationCap, CheckCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CERTIFICATIONS, EDUCATION_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const JourneyAndCertifications: React.FC = () => {
  const triggerCelebration = (e: React.MouseEvent) => {
    sound.playChime();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { x, y },
      colors: ['#ff4d00', '#ffffff', '#27272a', '#ff8533'],
      disableForReducedMotion: true
    });
  };

  return (
    <section id="journey" className="py-24 md:py-36 bg-[#0a0a0a] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header (Matching Matteo Backer Editorial Typography) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest mb-3">
              <span>05 / 06</span>
              <span className="w-8 h-[1px] bg-[#ff4d00]" />
              <span>ACADEMIC FOUNDATION & VERIFIED CREDENTIALS</span>
            </div>
            
            {/* Massive Double-Tier Condensed Title */}
            <div className="font-headline text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.9] select-none">
              <span className="text-white block">ACADEMIC &</span>
              <span className="text-zinc-600 hover:text-[#ff4d00] transition-colors block">
                CERTIFIED MASTERY
              </span>
            </div>
          </div>

          <p className="max-w-md text-zinc-400 font-space text-sm md:text-base leading-relaxed">
            Rigorous undergraduate computer science discipline paired with top-tier certifications in multi-agent orchestration, LLM engineering, and relational data architecture.
          </p>
        </div>

        {/* Content Layout: Academic Pillar & Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Academic Milestone Card (VNR VJIET) */}
          <div className="lg:col-span-5 bg-zinc-950 border border-white/10 p-6 md:p-8 rounded-sm shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 border-b border-l border-[#ff4d00]/30 pointer-events-none" />
            
            <div className="flex items-center gap-3 text-xs font-mono text-[#ff4d00] uppercase tracking-wider mb-4">
              <GraduationCap className="w-4 h-4" />
              <span>CORE EDUCATION</span>
            </div>

            <h3 className="font-headline text-2xl md:text-3xl text-white tracking-wide mb-1">
              VNR VJIET
            </h3>
            <div className="text-xs font-mono text-zinc-400 mb-4">
              {EDUCATION_DATA.institution}
            </div>

            <div className="p-3 bg-zinc-900 border border-white/10 rounded-sm mb-6 flex justify-between items-center text-xs font-mono">
              <span className="text-white font-bold">{EDUCATION_DATA.degree}</span>
              <span className="text-[#ff4d00]">{EDUCATION_DATA.period}</span>
            </div>

            <p className="text-xs md:text-sm font-space text-zinc-300 leading-relaxed mb-6">
              {EDUCATION_DATA.description}
            </p>

            <div className="space-y-2 border-t border-white/10 pt-4">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-2">
                Curricular Focus Areas:
              </span>
              {EDUCATION_DATA.highlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-2 text-xs font-space text-zinc-400">
                  <span className="text-[#ff4d00] font-mono mt-0.5">&gt;</span>
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Verified Certifications List */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-500 uppercase tracking-widest pb-2 border-b border-white/10">
              <span>ISSUING AUTHORITY</span>
              <span>VALIDATION STATUS</span>
            </div>

            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                onMouseEnter={() => sound.playHover()}
                onClick={triggerCelebration}
                className="p-6 bg-zinc-950 border border-white/10 hover:border-[#ff4d00]/60 rounded-sm transition-all duration-300 group cursor-pointer shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-sm bg-[#ff4d00]/10 border border-[#ff4d00]/40 flex items-center justify-center text-[#ff4d00] group-hover:bg-[#ff4d00] group-hover:text-black transition-all">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-space font-bold text-base md:text-lg text-white group-hover:text-[#ff4d00] transition-colors">
                        {cert.title}
                      </h4>
                      <span className="text-xs font-mono text-zinc-400">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 font-bold tracking-wider uppercase">
                      <CheckCircle className="w-3 h-3" />
                      <span>{cert.badgeText}</span>
                    </span>
                    <Sparkles className="w-4 h-4 text-zinc-600 group-hover:text-[#ff4d00] transition-colors" />
                  </div>
                </div>

                <p className="text-xs md:text-sm font-space text-zinc-400 leading-relaxed pl-0 sm:pl-12">
                  {cert.description}
                </p>

                <div className="mt-3 pl-0 sm:pl-12 flex items-center gap-1 text-[11px] font-mono text-[#ff4d00] opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>[CLICK TO VERIFY CELEBRATION]</span>
                </div>
              </div>
            ))}

            {/* Language & Communication Badges */}
            <div className="p-4 bg-zinc-950/60 border border-white/10 rounded-sm flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-2">
                <span className="text-[#ff4d00]">●</span>
                <span>LINGUISTIC MASTERY:</span>
                <span className="text-white font-bold">English (Fluent), Hindi, Telugu</span>
              </div>
              <div>
                SOFT SKILLS: <span className="text-zinc-200">Critical Problem Solving, Collaborative Execution</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

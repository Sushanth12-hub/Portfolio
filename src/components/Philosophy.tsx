import React from 'react';
import { Quote } from 'lucide-react';
import { ENGINEERING_CREED } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const Philosophy: React.FC = () => {
  return (
    <section id="creed" className="py-24 md:py-36 bg-[#0a0a0a] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest mb-12">
          <span>06 / 06</span>
          <span className="w-8 h-[1px] bg-[#ff4d00]" />
          <span>ENGINEERING CREED & CORE ETHOS</span>
        </div>

        {/* Central Editorial Quote (Matching Matteo Backer Editorial Typography) */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <Quote className="w-10 h-10 text-[#ff4d00] mx-auto mb-6 opacity-70" />
          
          <h2 className="font-space text-2xl sm:text-4xl lg:text-5xl font-medium text-zinc-300 leading-[1.25] tracking-tight">
            “Software should never guess. In both heavy refinery SCADA operations and delicate financial modeling, the mission is the same:{' '}
            <span className="text-white font-bold underline decoration-[#ff4d00] decoration-2 underline-offset-8">
              deterministic evidence
            </span>
            , absolute{' '}
            <span className="text-[#ff4d00] font-bold">
              algorithmic integrity
            </span>
            , and seamless user empowerment.”
          </h2>

          <div className="mt-8 flex flex-col items-center justify-center">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#ff4d00] mb-3 shadow-[0_0_20px_rgba(255,77,0,0.4)]">
              <img
                src="/assets/sushanth_profile.png"
                alt="Sushanth Reddy"
                className="w-full h-full object-cover filter grayscale contrast-125"
              />
            </div>
            <div className="font-headline text-lg tracking-wider text-white">
              SANGIDI SAI SUSHANTH REDDY
            </div>
            <div className="text-xs font-mono text-zinc-500">
              Computer Science Undergraduate • VNR VJIET
            </div>
          </div>
        </div>

        {/* 4 Architectural Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ENGINEERING_CREED.map((creed) => (
            <div
              key={creed.number}
              onMouseEnter={() => sound.playHover()}
              className="p-6 bg-zinc-950 border border-white/10 rounded-sm hover:border-[#ff4d00]/40 transition-colors group"
            >
              <div className="font-headline text-3xl text-zinc-600 group-hover:text-[#ff4d00] transition-colors mb-3">
                {creed.number}.
              </div>
              <p className="font-space text-xs md:text-sm text-zinc-300 leading-relaxed">
                {creed.statement}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

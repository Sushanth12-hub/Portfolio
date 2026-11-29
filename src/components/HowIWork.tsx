import React from 'react';
import { WORK_PROCESS } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const HowIWork: React.FC = () => {
  return (
    <section id="process" className="py-24 md:py-32 bg-[#0a0a0a] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest mb-3">
              <span>03 / 06</span>
              <span className="w-8 h-[1px] bg-[#ff4d00]" />
              <span>SYSTEMATIC METHODOLOGY</span>
            </div>
            <h2 className="font-headline text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white select-none">
              HOW I WORK
            </h2>
          </div>

          <p className="max-w-md text-zinc-400 font-space text-sm md:text-base leading-relaxed">
            A battle-tested 4-stage engineering lifecycle designed to turn raw telemetry and complex operational briefs into reliable, zero-hallucination digital products.
          </p>
        </div>

        {/* 4-Step Process Columns (Strictly Matching Matteo Backer Reference Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORK_PROCESS.map((stage, idx) => (
            <div
              key={stage.step}
              onMouseEnter={() => sound.playHover()}
              className={`p-6 md:p-8 rounded-sm transition-all duration-300 flex flex-col justify-between min-h-[380px] relative group ${
                stage.accent
                  ? 'bg-[#ff4d00] text-black shadow-[0_15px_40px_rgba(255,77,0,0.25)]'
                  : 'bg-zinc-950 border border-white/10 text-zinc-100 hover:border-white/30'
              }`}
            >
              {/* Top: Step Number */}
              <div>
                <div
                  className={`font-headline text-5xl sm:text-6xl tracking-tight mb-4 select-none ${
                    stage.accent ? 'text-black' : 'text-zinc-500 group-hover:text-[#ff4d00] transition-colors'
                  }`}
                >
                  {stage.step}.
                </div>

                {/* Stage Title */}
                <h3
                  className={`font-headline text-2xl md:text-3xl tracking-wide mb-2 ${
                    stage.accent ? 'text-black' : 'text-white'
                  }`}
                >
                  {stage.title}
                </h3>

                {/* Lead Subtitle */}
                <div
                  className={`font-mono text-xs uppercase tracking-wider mb-4 font-semibold ${
                    stage.accent ? 'text-black/75' : 'text-[#ff4d00]'
                  }`}
                >
                  // {stage.lead}
                </div>
              </div>

              {/* Bottom: Description */}
              <div className="mt-6 pt-4 border-t border-current/15">
                <p
                  className={`text-xs md:text-sm font-space leading-relaxed ${
                    stage.accent ? 'text-black font-medium' : 'text-zinc-400'
                  }`}
                >
                  {stage.description}
                </p>
              </div>

              {/* Decorative accent icon */}
              <div className="absolute top-4 right-4 text-xs font-mono opacity-60">
                0{idx + 1}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

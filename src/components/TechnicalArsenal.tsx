import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Cpu, Code2, Database, Network } from 'lucide-react';
import { TECHNICAL_ARSENAL } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const TechnicalArsenal: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const icons = [Cpu, Code2, Database, Network];

  return (
    <section id="arsenal" className="py-24 md:py-32 bg-[#0c0c0e] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Top Header Split: "02 / 06 WHAT [IMAGE] I OFFER" */}
        <div className="flex flex-col gap-6 mb-16">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest">
              <span>02 / 06</span>
              <span className="w-8 h-[1px] bg-[#ff4d00]" />
              <span>TECHNICAL ARSENAL & CAPABILITIES</span>
            </div>
            <a
              href="#works"
              onClick={() => sound.playClick()}
              onMouseEnter={() => sound.playHover()}
              className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-white/5 hover:bg-[#ff4d00] hover:text-black transition-all text-xs font-mono uppercase tracking-wider text-zinc-300"
            >
              <span>VIEW CASE STUDIES</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Matteo Backer Signature Big Headline Split */}
          <div className="flex flex-col md:flex-row items-baseline md:items-center justify-between gap-4">
            <div className="font-headline text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white select-none">
              WHAT
            </div>

            {/* Middle decorative technical badge */}
            <div className="hidden md:flex items-center gap-4 px-6 py-3 bg-zinc-950 border border-white/10 rounded-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff4d00] animate-ping" />
              <span className="text-xs font-mono text-zinc-300 uppercase tracking-widest">
                VERIFIED BY INDUSTRIAL IMPLEMENTATIONS & GLOBAL BENCHMARKS
              </span>
            </div>

            <div className="font-headline text-5xl sm:text-7xl lg:text-8xl tracking-tight text-[#ff4d00] select-none">
              I OFFER
            </div>
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
          {TECHNICAL_ARSENAL.map((cat, index) => {
            const Icon = icons[index % icons.length];
            const isActive = activeCategory === index;
            return (
              <button
                key={cat.number}
                onClick={() => {
                  sound.playClick();
                  setActiveCategory(index);
                }}
                onMouseEnter={() => sound.playHover()}
                className={`text-left p-4 rounded-sm border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#ff4d00] border-[#ff4d00] text-black shadow-lg'
                    : 'bg-zinc-950/70 border-white/10 text-zinc-400 hover:text-white hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold">{cat.number}</span>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[#ff4d00]'}`} />
                </div>
                <div className="font-space font-bold text-xs md:text-sm uppercase tracking-wide leading-tight line-clamp-1">
                  {cat.category.split('&')[0]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Category Deep-Dive Box */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="p-6 md:p-10 bg-zinc-950 border border-white/10 rounded-sm shadow-2xl relative overflow-hidden"
          >
            {/* Top Row: Category title and description */}
            <div className="max-w-3xl mb-8">
              <div className="flex items-center gap-2 text-xs font-mono text-[#ff4d00] uppercase tracking-widest mb-2">
                <span>SECTOR // {TECHNICAL_ARSENAL[activeCategory].number}</span>
              </div>
              <h3 className="font-headline text-3xl md:text-4xl text-white tracking-wide mb-3">
                {TECHNICAL_ARSENAL[activeCategory].category}
              </h3>
              <p className="text-zinc-400 font-space text-sm md:text-base leading-relaxed">
                {TECHNICAL_ARSENAL[activeCategory].description}
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TECHNICAL_ARSENAL[activeCategory].skills.map((skill, i) => (
                <div
                  key={i}
                  className="p-4 bg-zinc-900/80 border border-white/10 rounded-sm hover:border-[#ff4d00]/50 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-space font-bold text-sm md:text-base text-white group-hover:text-[#ff4d00] transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                      {skill.level}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                    <span>{skill.tag}</span>
                    <span className="text-[#ff4d00] opacity-0 group-hover:opacity-100 transition-opacity">
                      ● VERIFIED
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Proof Note */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-500">
              <div>FOUNDED ON RIGOROUS COMPUTER SCIENCE AT VNR VJIET</div>
              <div className="text-zinc-400">
                PROVEN IN: <span className="text-white">MRPL REFINERY</span> &{' '}
                <span className="text-white">FINANCIAL AGENT COCKPIT</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

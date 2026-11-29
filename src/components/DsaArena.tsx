import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Code2, ExternalLink, Calendar, CheckCircle } from 'lucide-react';
import { DSA_ARENA_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const DsaArena: React.FC = () => {
  const [activePlatformIndex, setActivePlatformIndex] = useState<number>(0);
  const activePlatform = DSA_ARENA_DATA.platforms[activePlatformIndex];

  return (
    <section id="dsa-arena" className="py-24 md:py-36 bg-[#0c0c0e] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest mb-3">
              <span>03 / 07</span>
              <span className="w-8 h-[1px] bg-[#ff4d00]" />
              <span>ALGORITHMIC EFFICIENCY & PROBLEM SOLVING</span>
            </div>
            <h2 className="font-headline text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white select-none">
              DSA ARENA
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="max-w-md text-zinc-400 font-space text-sm md:text-base leading-relaxed">
              Rigorous competitive programming telemetry tracking data structures, asymptotic optimization, and timed problem solving.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500 bg-white/5 px-2.5 py-1 rounded-sm border border-white/10">
              <Calendar className="w-3 h-3 text-[#ff4d00]" />
              <span>DATA TELEMETRY AUDITED: {DSA_ARENA_DATA.lastUpdated}</span>
            </div>
          </div>
        </div>

        {/* Global Summary KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-10">
          <div className="p-4 bg-zinc-950 border border-white/10 rounded-sm">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">TOTAL PROBLEMS SOLVED</div>
            <div className="font-headline text-3xl md:text-4xl text-[#ff4d00] mt-1 font-bold">
              {DSA_ARENA_DATA.summary.totalSolved}+
            </div>
            <div className="text-[10px] font-mono text-zinc-400 mt-1">Multi-Platform Aggregate</div>
          </div>

          <div className="p-4 bg-zinc-950 border border-white/10 rounded-sm">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">PEAK CONTEST RATING</div>
            <div className="font-headline text-3xl md:text-4xl text-white mt-1 font-bold">
              {DSA_ARENA_DATA.summary.highestContestRating}
            </div>
            <div className="text-[10px] font-mono text-emerald-400 mt-1">● Division 2 / Knight Track</div>
          </div>

          <div className="p-4 bg-zinc-950 border border-white/10 rounded-sm">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">CONTESTS PARTICIPATED</div>
            <div className="font-headline text-3xl md:text-4xl text-white mt-1 font-bold">
              {DSA_ARENA_DATA.summary.contestsParticipated}
            </div>
            <div className="text-[10px] font-mono text-zinc-400 mt-1">Rated Speed Rounds</div>
          </div>

          <div className="p-4 bg-zinc-950 border border-white/10 rounded-sm">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">CONSISTENCY STREAK</div>
            <div className="font-headline text-3xl md:text-4xl text-[#ff4d00] mt-1 font-bold">
              {DSA_ARENA_DATA.summary.activeStreak}
            </div>
            <div className="text-[10px] font-mono text-zinc-400 mt-1">Active Problem Solving</div>
          </div>

          <div className="col-span-2 lg:col-span-1 p-4 bg-zinc-950 border border-white/10 rounded-sm">
            <div className="text-[10px] font-mono text-zinc-500 uppercase">GLOBAL RANK BRACKET</div>
            <div className="font-headline text-3xl md:text-4xl text-white mt-1 font-bold">
              {DSA_ARENA_DATA.summary.globalPercentile}
            </div>
            <div className="text-[10px] font-mono text-zinc-400 mt-1">Among Global Candidates</div>
          </div>
        </div>

        {/* Platform Selector Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {DSA_ARENA_DATA.platforms.map((platform, idx) => {
            const isActive = activePlatformIndex === idx;
            return (
              <button
                key={platform.name}
                onClick={() => {
                  sound.playClick();
                  setActivePlatformIndex(idx);
                }}
                onMouseEnter={() => sound.playHover()}
                className={`text-left p-5 rounded-sm border transition-all cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'bg-[#ff4d00] border-[#ff4d00] text-black shadow-xl'
                    : 'bg-zinc-950 border-white/10 text-zinc-300 hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-space font-bold text-lg md:text-xl uppercase">
                    {platform.name}
                  </span>
                  <Trophy className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[#ff4d00]'}`} />
                </div>
                <div className="font-headline text-2xl mb-1">
                  {platform.problemsSolved} <span className="text-xs font-mono font-normal">SOLVED</span>
                </div>
                <div className={`text-xs font-mono truncate ${isActive ? 'text-black/80 font-bold' : 'text-zinc-500'}`}>
                  {platform.badge}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Platform Deep Dive & Dynamic Rating Progression */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Left Column: Platform Identity Card */}
          <div className="lg:col-span-5 bg-zinc-950 border border-white/10 p-6 md:p-8 rounded-sm shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div>
                <div className="text-xs font-mono text-[#ff4d00] uppercase font-bold">
                  ACTIVE PLATFORM AUDIT
                </div>
                <h3 className="font-headline text-3xl text-white tracking-wide">
                  {activePlatform.name}
                </h3>
                <span className="text-xs font-mono text-zinc-400">
                  Handle: @{activePlatform.handle}
                </span>
              </div>

              <a
                href={activePlatform.profileUrl}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => sound.playHover()}
                className="p-2.5 rounded-sm bg-white/5 border border-white/15 hover:bg-[#ff4d00] hover:text-black transition-colors"
                title="View Verified Profile"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6 font-mono text-xs">
              <div className="p-3 bg-zinc-900 rounded-sm border border-white/5">
                <span className="text-zinc-500 block mb-1">CURRENT RATING</span>
                <span className="font-headline text-xl text-white font-bold">
                  {activePlatform.currentRating || 'N/A'}
                </span>
              </div>
              <div className="p-3 bg-zinc-900 rounded-sm border border-white/5">
                <span className="text-zinc-500 block mb-1">PEAK RATING</span>
                <span className="font-headline text-xl text-[#ff4d00] font-bold">
                  {activePlatform.highestRating || 'N/A'}
                </span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">
                Platform Verification Highlights:
              </span>
              {activePlatform.highlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs font-space text-zinc-300">
                  <CheckCircle className="w-3.5 h-3.5 text-[#ff4d00] mt-0.5 shrink-0" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>

            <div className="p-3 bg-black/60 border border-white/5 rounded-sm flex items-center justify-between text-xs font-mono text-zinc-400">
              <span>STATUS:</span>
              <span className="text-emerald-400 font-bold">● VERIFIED CREDENTIALS</span>
            </div>
          </div>

          {/* Right Column: Dynamic Rating Progression Chart */}
          <div className="lg:col-span-7 bg-zinc-950 border border-white/10 p-6 md:p-8 rounded-sm shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div>
                  <div className="text-xs font-mono text-[#ff4d00] uppercase font-bold">
                    CONTEST TRAJECTORY
                  </div>
                  <h4 className="font-space font-bold text-xl text-white">
                    Rating Progression & Peak Performance
                  </h4>
                </div>
                <div className="text-xs font-mono text-zinc-400">
                  Peak: <span className="text-[#ff4d00] font-bold">1680</span>
                </div>
              </div>

              {/* Dynamic SVG Polyline Chart */}
              <div className="h-56 w-full bg-zinc-900/60 border border-white/10 rounded-sm p-4 relative flex flex-col justify-between overflow-hidden">
                <div className="flex justify-between text-[10px] font-mono text-zinc-500 border-b border-white/5 pb-1">
                  <span>1700 (KNIGHT THRESHOLD)</span>
                  <span>1400 (BASE)</span>
                </div>

                <svg className="w-full h-36" viewBox="0 0 500 120" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
                  <line x1="0" y1="70" x2="500" y2="70" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />

                  {/* Gradient Fill under Curve */}
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ff4d00" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#ff4d00" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  <polygon
                    points="0,110 0,90 80,75 160,65 240,48 320,35 400,18 500,28 500,110"
                    fill="url(#chartGradient)"
                  />

                  {/* Rating Line */}
                  <polyline
                    fill="none"
                    stroke="#ff4d00"
                    strokeWidth="2.5"
                    points="0,90 80,75 160,65 240,48 320,35 400,18 500,28"
                  />

                  {/* Interactive Nodes */}
                  {[
                    { cx: 80, cy: 75, r: 1460 },
                    { cx: 160, cy: 65, r: 1515 },
                    { cx: 240, cy: 48, r: 1580 },
                    { cx: 320, cy: 35, r: 1625 },
                    { cx: 400, cy: 18, r: 1680, peak: true },
                    { cx: 500, cy: 28, r: 1642 }
                  ].map((pt, i) => (
                    <circle
                      key={i}
                      cx={pt.cx}
                      cy={pt.cy}
                      r={pt.peak ? 5 : 3.5}
                      fill={pt.peak ? '#ffffff' : '#ff4d00'}
                      stroke="#000"
                      strokeWidth="1.5"
                      className="cursor-pointer hover:r-6 transition-all"
                    />
                  ))}
                </svg>

                <div className="flex justify-between text-[10px] font-mono text-zinc-500 pt-1 border-t border-white/5">
                  <span>JAN 2026</span>
                  <span>MAY 2026</span>
                  <span>OCT 2026 (PEAK 1680)</span>
                  <span>NOV 2026</span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs font-mono text-zinc-400">
              💡 <span className="text-white font-bold">Algorithmic Philosophy:</span> Focus on sub-second optimal bounds, minimizing auxiliary space complexity ($O(1)$ when feasible), and robust edge-case coverage.
            </p>
          </div>

        </div>

        {/* Algorithmic Topic Mastery Breakdown Grid */}
        <div className="p-6 md:p-8 bg-zinc-950 border border-white/10 rounded-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#ff4d00]" />
              <h4 className="font-space font-bold text-lg text-white uppercase">
                Core Algorithmic Topic Proficiencies
              </h4>
            </div>
            <span className="text-xs font-mono text-zinc-500 hidden sm:block">
              CURATED BENCHMARKS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DSA_ARENA_DATA.topics.map((t, i) => (
              <div key={i} className="p-4 bg-zinc-900/80 border border-white/10 rounded-sm">
                <div className="flex justify-between items-center text-xs font-mono mb-2">
                  <span className="font-space font-bold text-white">{t.topic}</span>
                  <span className="text-[#ff4d00] font-bold">{t.count} Problems</span>
                </div>

                <div className="w-full h-1.5 bg-black rounded-full overflow-hidden mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${t.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.05 }}
                    className="h-full bg-gradient-to-r from-[#ff4d00] to-orange-400"
                  />
                </div>

                <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                  <span>Proficiency: {t.proficiency}</span>
                  <span>{t.percent}% Success</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

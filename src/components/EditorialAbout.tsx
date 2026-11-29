import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sound } from '../utils/audio';

export const EditorialAbout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'statement' | 'timeline' | 'interests'>('statement');

  const thumbnailRibbon = [
    { title: 'MRPL SCADA Dashboard', img: '/assets/mrpl_dashboard.png', tag: 'Vibration & Telemetry' },
    { title: 'Vision & NDT Matrix', img: '/assets/mrpl_vision.png', tag: 'Acoustic / Visual Anomaly' },
    { title: 'Real-Time SCADA Graphs', img: '/assets/mrpl_scada.png', tag: 'OEM Threshold Curvature' },
    { title: 'Ranked Hypotheses', img: '/assets/mrpl_hypotheses.png', tag: 'Deterministic Root-Cause' },
    { title: 'Decision Cockpit', img: '/assets/mrpl_cockpit.png', tag: 'Financial & LOTO Protocols' },
    { title: 'Equipment Dossier', img: '/assets/mrpl_dossier.png', tag: 'Asset History' },
  ];

  const technicalInterests = [
    { title: 'Artificial Intelligence', desc: 'Autonomous multi-agent architectures, deterministic tool-use & LLM orchestration.', tag: 'OpenAI Certified' },
    { title: 'Machine Learning & NDT', desc: 'Ultrasonic thickness cross-referencing, multi-modal vision inspection & predictive modeling.', tag: 'Vision & Signal' },
    { title: 'Software Engineering', desc: 'High-concurrency microservices, modular React/TypeScript design systems & contract-first APIs.', tag: 'Production-Grade' },
    { title: 'Competitive Programming', desc: 'Active contestant across LeetCode, CodeChef, and Codeforces solving complex combinatorial problems.', tag: '500+ Solved' },
    { title: 'Data Structures & Algorithms', desc: 'Asymptotic optimization, graph traversals, dynamic programming, and cache-coherent algorithms.', tag: 'C++ & Java' },
    { title: 'Computer Science Fundamentals', desc: 'Operating systems, memory mechanics, networking protocols, and ACID-compliant relational schemas.', tag: 'VNR VJIET' }
  ];

  const milestones = [
    {
      year: '2025 — 2029',
      title: 'B.Tech in Computer Science and Engineering',
      org: 'VNR VJIET (Hyderabad, India)',
      detail: 'Core curriculum in Data Structures, Algorithms, Computer Architecture, and Systems Design.'
    },
    {
      year: '2026',
      title: 'Industrial SCADA Maintenance Platform',
      org: 'Mangalore Refinery & Petrochemicals Ltd (MRPL)',
      detail: 'Engineered AI-backed telemetry investigation cockpit analyzing real refinery vibration data against OEM limits.'
    },
    {
      year: '2026',
      title: 'OpenAI & Claude Certified Agent Engineer',
      org: 'OpenAI & Anthropic / Claude',
      detail: 'Certified in production multi-agent workflows, function calling, prompt steering, and enterprise AI safety.'
    },
    {
      year: '2026',
      title: 'Buy or Wait? AI Financial Decision Agent',
      org: 'Autonomous FinTech Architecture',
      detail: 'Engineered deterministic 90-day cash-flow forecasting engine and multimodal receipt verification.'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-[#0a0a0a] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Index Marker */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-12">
          <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest">
            <span>01 / 07</span>
            <span className="w-8 h-[1px] bg-[#ff4d00]" />
            <span>EDITORIAL PHILOSOPHY & IDENTITY 2.0</span>
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-zinc-950 rounded-full border border-white/10">
            {(['statement', 'timeline', 'interests'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  sound.playSwitch();
                  setActiveTab(tab);
                }}
                className={`px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-full transition-all cursor-pointer ${
                  activeTab === tab ? 'bg-[#ff4d00] text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab === 'statement' ? 'Manifesto' : tab === 'timeline' ? 'Timeline' : 'Interests'}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Tab Views */}
        {activeTab === 'statement' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-8">
              <h2 className="font-space text-2xl sm:text-3xl lg:text-4xl leading-[1.3] text-zinc-400 font-medium tracking-tight">
                I engineer{' '}
                <span className="text-white font-bold underline decoration-[#ff4d00] decoration-2 underline-offset-4">
                  autonomous AI workflows
                </span>{' '}
                and{' '}
                <span className="text-white font-bold">
                  high-fidelity reactive systems
                </span>{' '}
                that bridge complex{' '}
                <span className="text-[#ff4d00] font-bold">
                  real-time sensory telemetry
                </span>{' '}
                with{' '}
                <span className="text-white font-bold">
                  deterministic decision intelligence
                </span>
                . Every build begins with a clear{' '}
                <span className="text-white font-bold">
                  algorithmic concept
                </span>
                , robust{' '}
                <span className="text-white font-bold">
                  system architecture
                </span>
                , and zero-compromise{' '}
                <span className="text-white font-bold underline decoration-[#ff4d00] decoration-2 underline-offset-4">
                  production engineering throughout
                </span>
                .
              </h2>

              <div className="mt-8 flex flex-wrap gap-3 text-xs font-mono text-zinc-400">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  #VNR_VJIET_CSE (2025–2029)
                </span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  #OPENAI_AGENT_CERTIFIED
                </span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  #CLAUDE_PLATFORM_101
                </span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                  #COMPETITIVE_PROGRAMMING
                </span>
              </div>
            </div>

            {/* Right Highlight Photo Accent */}
            <div className="lg:col-span-4">
              <div className="relative group overflow-hidden rounded-sm border border-white/15 bg-zinc-950 p-2 shadow-2xl">
                <div className="aspect-[4/3] overflow-hidden rounded-xs relative">
                  <img
                    src="/assets/mrpl_scada.png"
                    alt="Industrial Telemetry Engine"
                    className="w-full h-full object-cover filter contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3 right-3 text-xs font-mono text-white flex justify-between items-center">
                    <span className="text-[#ff4d00] font-bold">SCADA VIBRATION TRACE</span>
                    <span className="text-[10px] bg-black/70 px-2 py-0.5 rounded-sm">0.82 MM/S</span>
                  </div>
                </div>
                <p className="mt-2 text-[11px] font-mono text-zinc-400 leading-snug px-1">
                  Real refinery telemetry cross-analyzed against OEM vibration ceilings with millisecond resolution.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB: TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-4">
            {milestones.map((ms, i) => (
              <div key={i} className="p-6 bg-zinc-950 border border-white/10 rounded-sm hover:border-[#ff4d00]/50 transition-colors">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-[#ff4d00] font-bold">{ms.year}</span>
                  <span className="text-zinc-500 font-bold">STAGE 0{i + 1}</span>
                </div>
                <h3 className="font-space font-bold text-lg text-white mb-1">{ms.title}</h3>
                <div className="text-xs font-mono text-zinc-400 mb-2">{ms.org}</div>
                <p className="text-xs font-space text-zinc-300 leading-relaxed">{ms.detail}</p>
              </div>
            ))}
          </div>
        )}

        {/* TAB: TECHNICAL INTERESTS */}
        {activeTab === 'interests' && (
          <div className="mb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {technicalInterests.map((interest, i) => (
              <div key={i} className="p-5 bg-zinc-950 border border-white/10 rounded-sm hover:border-[#ff4d00]/50 transition-colors">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-white font-bold">{interest.title}</span>
                  <span className="text-[10px] font-mono text-[#ff4d00] bg-[#ff4d00]/10 px-2 py-0.5 rounded-full">{interest.tag}</span>
                </div>
                <p className="text-xs font-space text-zinc-400 leading-relaxed">{interest.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Thumbnail Ribbon / Ticker (Interactive Horizontal Preview Rail) */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              EXPLORE RECENT ARCHITECTURAL INTERFACES
            </span>
            <span className="text-xs font-mono text-[#ff4d00]">
              [INTERACTIVE EVIDENCE]
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {thumbnailRibbon.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                data-cursor="inspect"
                className="group relative aspect-video bg-zinc-900 border border-white/10 rounded-sm overflow-hidden cursor-pointer shadow-md"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover filter grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-colors" />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <div className="text-[10px] font-space font-bold text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-[8px] font-mono text-[#ff4d00] truncate">
                    {item.tag}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

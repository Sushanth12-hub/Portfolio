import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../utils/audio';

export const EditorialAbout: React.FC = () => {
  const thumbnailRibbon = [
    { title: 'MRPL SCADA Dashboard', img: '/assets/mrpl_dashboard.png', tag: 'Vibration & Telemetry' },
    { title: 'Vision & NDT Matrix', img: '/assets/mrpl_vision.png', tag: 'Acoustic / Visual Anomaly' },
    { title: 'Real-Time SCADA Graphs', img: '/assets/mrpl_scada.png', tag: 'OEM Threshold Curvature' },
    { title: 'Ranked Hypotheses', img: '/assets/mrpl_hypotheses.png', tag: 'Deterministic Root-Cause' },
    { title: 'Decision Cockpit', img: '/assets/mrpl_cockpit.png', tag: 'Financial & LOTO Protocols' },
    { title: 'Equipment Dossier', img: '/assets/mrpl_dossier.png', tag: 'Asset History' },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#0a0a0a] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest mb-10">
          <span>01 / 06</span>
          <span className="w-8 h-[1px] bg-[#ff4d00]" />
          <span>EDITORIAL PHILOSOPHY & CAPABILITY</span>
        </div>

        {/* Editorial Text Block with Asymmetrical Photo Card */}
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

            <div className="mt-8 flex flex-wrap gap-4 text-xs font-mono text-zinc-500">
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                #VNR_VJIET_CSE
              </span>
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                #OPENAI_AGENT_CERTIFIED
              </span>
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                #CLAUDE_PLATFORM_VERIFIED
              </span>
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                #MRPL_TELEMETRY_CONTRIBUTOR
              </span>
            </div>
          </div>

          {/* Right Highlight Photo Accent */}
          <div className="lg:col-span-4">
            <div className="relative group overflow-hidden rounded-sm border border-white/15 bg-zinc-950 p-2">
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

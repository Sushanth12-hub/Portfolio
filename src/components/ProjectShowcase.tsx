import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Activity } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';
import { sound } from '../utils/audio';

export const ProjectShowcase: React.FC = () => {
  const [activeProject, setActiveProject] = useState<string>(PROJECTS[0].id);
  const [activeTab, setActiveTab] = useState<'overview' | 'telemetry' | 'architecture'>('overview');

  // MRPL Interactive Simulator State
  const [vibrationVal, setVibrationVal] = useState<number>(2.8);
  const [selectedAsset, setSelectedAsset] = useState<'P-204A' | 'C-102B'>('P-204A');

  // Buy or Wait Interactive Simulator State
  const [purchaseAmt, setPurchaseAmt] = useState<number>(25000);
  const [paymentOption, setPaymentOption] = useState<'lump' | 'split3' | 'split6'>('split3');
  const [monthlySurplus, setMonthlySurplus] = useState<number>(18000);

  // Active Project Data
  const currentProject = PROJECTS.find((p) => p.id === activeProject) || PROJECTS[0];
  const [activeImage, setActiveImage] = useState<string>(currentProject.images.hero);

  // MRPL Anomaly Calculation
  const oemLimit = selectedAsset === 'P-204A' ? 2.5 : 3.0;
  const isAnomaly = vibrationVal > oemLimit;
  const anomalySeverity = vibrationVal > oemLimit * 1.4 ? 'CRITICAL' : isAnomaly ? 'WARNING' : 'NOMINAL';

  // Buy or Wait Calculation
  const upfrontCost = paymentOption === 'lump' ? purchaseAmt : paymentOption === 'split3' ? purchaseAmt / 3 : purchaseAmt / 6;
  const monthlyImpact = paymentOption === 'lump' ? 0 : paymentOption === 'split3' ? purchaseAmt / 3 : purchaseAmt / 6;
  const bufferRemaining = monthlySurplus - monthlyImpact;
  const purchaseSafety = bufferRemaining > 8000 ? 'OPTIMAL' : bufferRemaining > 2000 ? 'CAUTION' : 'DEFICIT_RISK';

  return (
    <section id="works" className="py-24 md:py-36 bg-[#0c0c0e] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest mb-3">
              <span>04 / 06</span>
              <span className="w-8 h-[1px] bg-[#ff4d00]" />
              <span>SELECTED WORKS & CASE STUDIES</span>
            </div>
            <h2 className="font-headline text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white select-none">
              PRODUCTION BUILDS
            </h2>
          </div>

          <p className="max-w-md text-zinc-400 font-space text-sm md:text-base leading-relaxed">
            Industrial and enterprise solutions engineered with zero-hallucination deterministic pipelines, interactive cockpits, and strict architectural standards.
          </p>
        </div>

        {/* Project Selector Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              onClick={() => {
                sound.playClick();
                setActiveProject(project.id);
                setActiveImage(project.images.hero);
                setActiveTab('overview');
              }}
              onMouseEnter={() => sound.playHover()}
              className={`flex-1 text-left p-5 rounded-sm border transition-all cursor-pointer ${
                activeProject === project.id
                  ? 'bg-[#ff4d00] border-[#ff4d00] text-black shadow-xl'
                  : 'bg-zinc-950 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono mb-1 font-bold">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <div className="font-headline text-xl md:text-2xl tracking-wide uppercase truncate">
                {project.title}
              </div>
            </button>
          ))}
        </div>

        {/* Case Study Container */}
        <div className="bg-zinc-950 border border-white/15 rounded-sm overflow-hidden shadow-2xl">
          
          {/* Top Bar with Case Study Metadata & View Switcher */}
          <div className="p-4 md:p-6 bg-zinc-900/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-[#ff4d00] uppercase tracking-wider font-bold">
                // CASE STUDY // {currentProject.year}
              </div>
              <h3 className="font-headline text-2xl md:text-4xl text-white tracking-wide">
                {currentProject.title}
              </h3>
              <p className="text-xs md:text-sm font-space text-zinc-400">
                {currentProject.subtitle}
              </p>
            </div>

            {/* View Mode Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-black/60 rounded-full border border-white/10">
              <button
                onClick={() => {
                  sound.playSwitch();
                  setActiveTab('overview');
                }}
                className={`px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-full transition-all cursor-pointer ${
                  activeTab === 'overview' ? 'bg-[#ff4d00] text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => {
                  sound.playSwitch();
                  setActiveTab('telemetry');
                }}
                className={`px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-full transition-all flex items-center gap-1 cursor-pointer ${
                  activeTab === 'telemetry' ? 'bg-[#ff4d00] text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Live Simulator</span>
              </button>
              <button
                onClick={() => {
                  sound.playSwitch();
                  setActiveTab('architecture');
                }}
                className={`px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-full transition-all cursor-pointer ${
                  activeTab === 'architecture' ? 'bg-[#ff4d00] text-black font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Architecture
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="p-6 md:p-10">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  {/* Left Column: Visual Media & Thumbnails */}
                  <div className="lg:col-span-7 flex flex-col gap-4">
                    <div className="relative aspect-video rounded-sm overflow-hidden bg-black border border-white/15 group shadow-xl">
                      <img
                        src={activeImage}
                        alt={currentProject.title}
                        className="w-full h-full object-cover filter contrast-110 transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-sm border border-white/10 text-[10px] font-mono text-[#ff4d00] uppercase font-bold">
                        GROUND-TRUTH UI
                      </div>
                    </div>

                    {/* Image Thumbnails Switcher */}
                    <div className="grid grid-cols-5 gap-2">
                      {currentProject.images.thumbnails.map((thumb, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            sound.playClick();
                            setActiveImage(thumb);
                          }}
                          onMouseEnter={() => sound.playHover()}
                          className={`aspect-video rounded-sm overflow-hidden border transition-all cursor-pointer ${
                            activeImage === thumb ? 'border-[#ff4d00] ring-1 ring-[#ff4d00]' : 'border-white/10 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={thumb} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>

                    {/* Metrics Bar */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                      {currentProject.metrics.map((m, i) => (
                        <div key={i} className="p-3 bg-zinc-900 border border-white/10 rounded-sm">
                          <div className="text-[10px] font-mono text-zinc-500 uppercase">{m.label}</div>
                          <div className="font-headline text-lg text-white font-bold">{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Narrative, Contributions & Tech Stack */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                    <div>
                      <h4 className="font-space font-bold text-lg text-white mb-2">System Overview</h4>
                      <p className="text-zinc-300 font-space text-sm leading-relaxed mb-6">
                        {currentProject.overview}
                      </p>

                      <h4 className="font-space font-bold text-sm text-[#ff4d00] uppercase tracking-wider mb-3">
                        Key Engineering Contributions
                      </h4>
                      <ul className="space-y-2.5 text-xs font-space text-zinc-300 mb-6">
                        {currentProject.bulletPoints.map((point, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d00] mt-1.5 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <h4 className="font-space font-bold text-xs text-zinc-400 uppercase tracking-wider mb-2">
                        Technologies Deployed
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {currentProject.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-sm text-[11px] font-mono text-zinc-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="pt-4 border-t border-white/10 flex items-center gap-4">
                      <a
                        href={currentProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => sound.playClick()}
                        className="flex items-center gap-2 px-4 py-2.5 bg-[#ff4d00] hover:bg-[#ff661a] text-black font-space font-bold text-xs uppercase tracking-wider rounded-sm transition-all"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>Inspect Repository</span>
                      </a>
                      <button
                        onClick={() => {
                          sound.playClick();
                          setActiveTab('telemetry');
                        }}
                        className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-space text-xs uppercase tracking-wider rounded-sm transition-all cursor-pointer"
                      >
                        <Activity className="w-4 h-4 text-[#ff4d00]" />
                        <span>Launch Simulator</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* LIVE SIMULATOR TAB */}
              {activeTab === 'telemetry' && (
                <motion.div
                  key="telemetry"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-black/90 p-6 md:p-8 rounded-sm border border-white/10"
                >
                  {currentProject.id === 'mrpl-investigator' ? (
                    /* MRPL SCADA & ANOMALY SIMULATOR */
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                        <div>
                          <div className="text-xs font-mono text-[#ff4d00] uppercase font-bold">
                            REAL-TIME TELEMETRY HARDWARE EMULATOR
                          </div>
                          <h4 className="font-headline text-2xl text-white">
                            MRPL Refinery SCADA Stream (P-204 Hydrocracker)
                          </h4>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-xs">
                          <span>ASSET SELECTOR:</span>
                          {(['P-204A', 'C-102B'] as const).map((asset) => (
                            <button
                              key={asset}
                              onClick={() => {
                                sound.playClick();
                                setSelectedAsset(asset);
                              }}
                              className={`px-3 py-1 rounded-sm border transition-all cursor-pointer ${
                                selectedAsset === asset
                                  ? 'bg-[#ff4d00] border-[#ff4d00] text-black font-bold'
                                  : 'bg-zinc-900 border-white/10 text-zinc-400'
                              }`}
                            >
                              {asset}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Interactive Vibration Slider */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7 space-y-4">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-zinc-400">INJECT SCADA VIBRATION VELOCITY (RMS):</span>
                            <span className="text-xl font-headline text-[#ff4d00] tabular-nums font-bold">
                              {vibrationVal.toFixed(2)} mm/s
                            </span>
                          </div>

                          <input
                            type="range"
                            min="0.5"
                            max="5.0"
                            step="0.05"
                            value={vibrationVal}
                            onChange={(e) => setVibrationVal(parseFloat(e.target.value))}
                            className="w-full accent-[#ff4d00] cursor-pointer"
                          />

                          <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                            <span>0.5 mm/s (IDLE)</span>
                            <span className="text-amber-400 font-bold">OEM CEILING: {oemLimit.toFixed(1)} mm/s</span>
                            <span>5.0 mm/s (CATASTROPHIC)</span>
                          </div>

                          {/* Real-time Simulated Waveform SVG */}
                          <div className="h-28 w-full bg-zinc-950 border border-white/10 rounded-sm p-2 relative overflow-hidden flex items-end">
                            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 300 100">
                              <line x1="0" y1={100 - (oemLimit / 5.0) * 80} x2="300" y2={100 - (oemLimit / 5.0) * 80} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth="1.5" />
                              <path
                                d={`M 0 50 Q 25 ${50 - vibrationVal * 8} 50 50 T 100 50 T 150 50 T 200 50 T 250 50 T 300 50`}
                                fill="none"
                                stroke={isAnomaly ? '#ff4d00' : '#10b981'}
                                strokeWidth="2.5"
                              />
                            </svg>
                            <span className="absolute top-2 right-2 text-[9px] font-mono text-zinc-500">
                              FAST FOURIER TRANSFORM (FFT) 1X/2X
                            </span>
                          </div>
                        </div>

                        {/* Telemetry Output HUD */}
                        <div className="md:col-span-5 p-4 bg-zinc-900 border border-white/10 rounded-sm space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono text-zinc-400">STATUS CLASSIFICATION:</span>
                            <span
                              className={`px-2.5 py-1 rounded-sm text-xs font-mono font-bold ${
                                anomalySeverity === 'CRITICAL'
                                  ? 'bg-red-500 text-white animate-pulse'
                                  : anomalySeverity === 'WARNING'
                                  ? 'bg-amber-500 text-black'
                                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                              }`}
                            >
                              {anomalySeverity}
                            </span>
                          </div>

                          <div className="space-y-2 text-xs font-mono border-t border-white/10 pt-3">
                            <div className="flex justify-between">
                              <span className="text-zinc-500">OEM Limit Deviation:</span>
                              <span className={isAnomaly ? 'text-[#ff4d00] font-bold' : 'text-emerald-400'}>
                                {isAnomaly ? `+${((vibrationVal - oemLimit) / oemLimit * 100).toFixed(1)}%` : 'WITHIN BOUNDS'}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-zinc-500">Predicted Root Cause:</span>
                              <span className="text-white font-medium">
                                {vibrationVal > 3.8 ? 'Cavitation / Impeller Blade Fracture' : vibrationVal > oemLimit ? 'Radial Bearing Clearance Wear' : 'Nominal Operation'}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-zinc-500">Automated LOTO Mandate:</span>
                              <span className={vibrationVal > 3.8 ? 'text-red-400 font-bold' : 'text-zinc-400'}>
                                {vibrationVal > 3.8 ? 'TRIGGER PROTOCOL SOP-22' : 'NOT REQUIRED'}
                              </span>
                            </div>
                          </div>

                          <div className="p-2.5 bg-black rounded-sm border border-white/5 text-[11px] font-mono text-zinc-300">
                            💡 <span className="text-white font-bold">Evidence Trace:</span> Cross-referenced with NDT ultrasonic thickness records and ISO 10816-3 machinery vibration standards.
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* BUY OR WAIT CASH-FLOW SIMULATOR */
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                        <div>
                          <div className="text-xs font-mono text-[#ff4d00] uppercase font-bold">
                            DETERMINISTIC 90-DAY CASH-FLOW ENGINE
                          </div>
                          <h4 className="font-headline text-2xl text-white">
                            Autonomous Purchase Feasibility Cockpit
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span>PAYMENT MODE:</span>
                          {(['lump', 'split3', 'split6'] as const).map((opt) => (
                            <button
                              key={opt}
                              onClick={() => {
                                sound.playClick();
                                setPaymentOption(opt);
                              }}
                              className={`px-3 py-1 rounded-sm border transition-all cursor-pointer ${
                                paymentOption === opt
                                  ? 'bg-[#ff4d00] border-[#ff4d00] text-black font-bold'
                                  : 'bg-zinc-900 border-white/10 text-zinc-400'
                              }`}
                            >
                              {opt === 'lump' ? 'Immediate Cash' : opt === 'split3' ? '3 Months' : '6 Months'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7 space-y-4">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-zinc-400">DISCRETIONARY EXPENSE AMOUNT:</span>
                            <span className="text-xl font-headline text-[#ff4d00] tabular-nums font-bold">
                              ₹{purchaseAmt.toLocaleString()}
                            </span>
                          </div>

                          <input
                            type="range"
                            min="5000"
                            max="100000"
                            step="2500"
                            value={purchaseAmt}
                            onChange={(e) => setPurchaseAmt(parseInt(e.target.value))}
                            className="w-full accent-[#ff4d00] cursor-pointer"
                          />

                          <div className="flex justify-between items-center text-xs font-mono pt-2">
                            <span className="text-zinc-400">MONTHLY FREE CASH-FLOW SURPLUS:</span>
                            <span className="text-white font-mono font-bold">
                              ₹{monthlySurplus.toLocaleString()}
                            </span>
                          </div>

                          <input
                            type="range"
                            min="10000"
                            max="50000"
                            step="2000"
                            value={monthlySurplus}
                            onChange={(e) => setMonthlySurplus(parseInt(e.target.value))}
                            className="w-full accent-zinc-400 cursor-pointer"
                          />

                          {/* 90-Day Trajectory Projection Graph */}
                          <div className="h-28 w-full bg-zinc-950 border border-white/10 rounded-sm p-2 relative flex items-end">
                            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 300 100">
                              <path
                                d={`M 0 ${80 - (monthlySurplus / 50000) * 40} Q 100 ${100 - (bufferRemaining / 50000) * 60} 200 ${90 - (bufferRemaining / 40000) * 50} T 300 30`}
                                fill="none"
                                stroke={purchaseSafety === 'OPTIMAL' ? '#10b981' : purchaseSafety === 'CAUTION' ? '#f59e0b' : '#ef4444'}
                                strokeWidth="2.5"
                              />
                            </svg>
                            <span className="absolute top-2 right-2 text-[9px] font-mono text-zinc-500">
                              90-DAY DETERMINISTIC LIQUIDITY CURVE
                            </span>
                          </div>
                        </div>

                        {/* Cockpit Decision Evaluation */}
                        <div className="md:col-span-5 p-4 bg-zinc-900 border border-white/10 rounded-sm space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono text-zinc-400">AGENT VERDICT:</span>
                            <span
                              className={`px-2.5 py-1 rounded-sm text-xs font-mono font-bold ${
                                purchaseSafety === 'OPTIMAL'
                                  ? 'bg-emerald-500 text-black'
                                  : purchaseSafety === 'CAUTION'
                                  ? 'bg-amber-500 text-black'
                                  : 'bg-red-500 text-white'
                              }`}
                            >
                              {purchaseSafety === 'OPTIMAL' ? 'SAFE TO PURCHASE' : purchaseSafety === 'CAUTION' ? 'PROCEED WITH BUFFER' : 'HIGH RISK DEFICIT'}
                            </span>
                          </div>

                          <div className="space-y-2 text-xs font-mono border-t border-white/10 pt-3">
                            <div className="flex justify-between">
                              <span className="text-zinc-500">Upfront Capital Drain:</span>
                              <span className="text-white font-bold">₹{Math.round(upfrontCost).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-zinc-500">Post-Purchase Monthly Buffer:</span>
                              <span className={bufferRemaining > 5000 ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                                ₹{Math.round(bufferRemaining).toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-zinc-500">Deterministic Confidence:</span>
                              <span className="text-[#ff4d00] font-bold">99.4% (AUDITED)</span>
                            </div>
                          </div>

                          <div className="p-2.5 bg-black rounded-sm border border-white/5 text-[11px] font-mono text-zinc-300">
                            🤖 <span className="text-white font-bold">Agent Rationale:</span> Discretionary spending within calibrated threshold without threatening fixed debt commitments or emergency allocations.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* ARCHITECTURE HIGHLIGHTS TAB */}
              {activeTab === 'architecture' && (
                <motion.div
                  key="architecture"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="max-w-2xl mb-4">
                    <h4 className="font-space font-bold text-lg text-white mb-1">Architectural Pillars</h4>
                    <p className="text-xs md:text-sm text-zinc-400 font-space">
                      Built for resilience, zero-drift telemetry, and sub-second deterministic responses.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentProject.architectureHighlights.map((arch, i) => (
                      <div key={i} className="p-4 bg-zinc-900 border border-white/10 rounded-sm flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#ff4d00] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-mono text-[#ff4d00] uppercase font-bold mb-1">
                            PILLAR 0{i + 1}
                          </div>
                          <div className="text-xs md:text-sm font-space text-zinc-200">
                            {arch}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};

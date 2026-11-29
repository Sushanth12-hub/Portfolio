import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Activity, Maximize2, X, ArrowRight, ShieldAlert, Cpu } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { GithubIcon } from './SocialIcons';
import { sound } from '../utils/audio';
import type { Project } from '../types';

export const ProjectShowcase: React.FC = () => {
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [activeTab, setActiveTab] = useState<'overview' | 'telemetry' | 'architecture' | 'challenges'>('overview');
  const [isFullscreenModalOpen, setIsFullscreenModalOpen] = useState(false);
  const [selectedPipelineStep, setSelectedPipelineStep] = useState<number>(0);

  // MRPL Interactive Simulator State
  const [vibrationVal, setVibrationVal] = useState<number>(2.8);
  const [selectedAsset, setSelectedAsset] = useState<'P-204A' | 'C-102B'>('P-204A');

  // Buy or Wait Interactive Simulator State
  const [purchaseAmt, setPurchaseAmt] = useState<number>(25000);
  const [paymentOption, setPaymentOption] = useState<'lump' | 'split3' | 'split6'>('split3');
  const [monthlySurplus, setMonthlySurplus] = useState<number>(18000);

  // Active Project Data
  const currentProject: Project = PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0];
  const [activeImage, setActiveImage] = useState<string>(currentProject.images.hero);

  // Calculations
  const oemLimit = selectedAsset === 'P-204A' ? 2.5 : 3.0;
  const isAnomaly = vibrationVal > oemLimit;
  const anomalySeverity = vibrationVal > oemLimit * 1.4 ? 'CRITICAL' : isAnomaly ? 'WARNING' : 'NOMINAL';

  const upfrontCost = paymentOption === 'lump' ? purchaseAmt : paymentOption === 'split3' ? purchaseAmt / 3 : purchaseAmt / 6;
  const monthlyImpact = paymentOption === 'lump' ? 0 : paymentOption === 'split3' ? purchaseAmt / 3 : purchaseAmt / 6;
  const bufferRemaining = monthlySurplus - monthlyImpact;
  const purchaseSafety = bufferRemaining > 8000 ? 'OPTIMAL' : bufferRemaining > 2000 ? 'CAUTION' : 'DEFICIT_RISK';

  const activePipeline = currentProject.architecturePipeline;
  const currentPipelineStep = activePipeline[selectedPipelineStep] || activePipeline[0];

  return (
    <section id="works" className="py-24 md:py-36 bg-[#0c0c0e] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest mb-3">
              <span>04 / 07</span>
              <span className="w-8 h-[1px] bg-[#ff4d00]" />
              <span>PROJECT LABORATORY 2.0 // DEEP CASE STUDIES</span>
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
                setActiveProjectId(project.id);
                setActiveImage(project.images.hero);
                setSelectedPipelineStep(0);
                setActiveTab('overview');
              }}
              onMouseEnter={() => sound.playHover()}
              className={`flex-1 text-left p-5 rounded-sm border transition-all cursor-pointer relative overflow-hidden ${
                activeProjectId === project.id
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

        {/* Main Case Study Container */}
        <div className="bg-zinc-950 border border-white/15 rounded-sm overflow-hidden shadow-2xl">
          
          {/* Top Bar with Case Study Metadata & View Switcher */}
          <div className="p-4 md:p-6 bg-zinc-900/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-[#ff4d00] uppercase tracking-wider font-bold">
                // CASE STUDY // {currentProject.year} // {currentProject.category}
              </div>
              <h3 className="font-headline text-2xl md:text-4xl text-white tracking-wide">
                {currentProject.title}
              </h3>
              <p className="text-xs md:text-sm font-space text-zinc-400">
                {currentProject.subtitle}
              </p>
            </div>

            {/* View Mode Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-black/60 rounded-full border border-white/10">
              {(['overview', 'telemetry', 'architecture', 'challenges'] as const).map((tab) => (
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
                  {tab === 'overview' ? 'Overview' : tab === 'telemetry' ? 'Live Simulator' : tab === 'architecture' ? 'Pipeline Diagram' : 'Challenges'}
                </button>
              ))}

              <button
                onClick={() => {
                  sound.playClick();
                  setIsFullscreenModalOpen(true);
                }}
                className="px-3 py-1 text-xs font-mono uppercase tracking-wider rounded-full bg-white/10 hover:bg-[#ff4d00] hover:text-black text-white transition-all flex items-center gap-1 cursor-pointer"
                title="Expand Fullscreen Showcase"
              >
                <Maximize2 className="w-3 h-3" />
                <span className="hidden sm:inline">Cinema View</span>
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="p-6 md:p-10">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: OVERVIEW */}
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
                      <h4 className="font-space font-bold text-lg text-white mb-2">Problem & Mission</h4>
                      <p className="text-zinc-300 font-space text-xs md:text-sm leading-relaxed mb-4">
                        {currentProject.problemStatement}
                      </p>

                      <h4 className="font-space font-bold text-sm text-[#ff4d00] uppercase tracking-wider mb-2">
                        Individual Engineering Contributions
                      </h4>
                      <ul className="space-y-2 text-xs font-space text-zinc-300 mb-6">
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
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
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
                        <span>Simulator</span>
                      </button>
                      <button
                        onClick={() => {
                          sound.playClick();
                          setActiveTab('architecture');
                        }}
                        className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-space text-xs uppercase tracking-wider rounded-sm transition-all cursor-pointer"
                      >
                        <Cpu className="w-4 h-4 text-[#ff4d00]" />
                        <span>Pipeline</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: LIVE SIMULATOR */}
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

              {/* TAB 3: INTERACTIVE ARCHITECTURE PIPELINE */}
              {activeTab === 'architecture' && (
                <motion.div
                  key="architecture"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <div className="max-w-2xl">
                    <h4 className="font-space font-bold text-lg text-white mb-1">
                      Interactive End-to-End Architecture Pipeline
                    </h4>
                    <p className="text-xs md:text-sm text-zinc-400 font-space">
                      Click any pipeline block to inspect data representations, algorithms, and safety verification boundaries.
                    </p>
                  </div>

                  {/* Horizontal Sequential Flow Diagram */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {activePipeline.map((step, idx) => {
                      const isSelected = selectedPipelineStep === idx;
                      return (
                        <button
                          key={step.id}
                          onClick={() => {
                            sound.playClick();
                            setSelectedPipelineStep(idx);
                          }}
                          onMouseEnter={() => sound.playHover()}
                          className={`p-4 rounded-sm border text-left transition-all cursor-pointer relative ${
                            isSelected
                              ? 'bg-[#ff4d00] border-[#ff4d00] text-black shadow-lg scale-102'
                              : 'bg-zinc-900 border-white/10 text-zinc-300 hover:border-white/30'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-mono mb-2">
                            <span className="font-bold">{step.number}</span>
                            {idx < activePipeline.length - 1 && (
                              <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-black' : 'text-[#ff4d00]'}`} />
                            )}
                          </div>
                          <div className="font-headline text-lg mb-1 leading-snug">
                            {step.title}
                          </div>
                          <div className={`text-[10px] font-mono ${isSelected ? 'text-black/80 font-bold' : 'text-zinc-500'}`}>
                            {step.shortDesc}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Pipeline Step Deep Inspection Card */}
                  <div className="p-6 bg-black border border-white/10 rounded-sm">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#ff4d00]">
                        <span>PIPELINE STAGE {currentPipelineStep.number}</span>
                        <span>//</span>
                        <span className="text-white font-bold">{currentPipelineStep.title}</span>
                      </div>
                      <div className="flex gap-1.5">
                        {currentPipelineStep.tags.map((t, i) => (
                          <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="font-space text-sm text-zinc-300 leading-relaxed mb-4">
                      {currentPipelineStep.technicalDetail}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      <div className="p-3 bg-zinc-950 rounded-sm border border-white/5 text-xs font-mono text-zinc-400">
                        <span className="text-white font-bold block mb-1">Algorithmic Guarantee:</span>
                        Deterministic ISO / mathematical bounds ensure 0% hallucination drift during live processing.
                      </div>
                      <div className="p-3 bg-zinc-950 rounded-sm border border-white/5 text-xs font-mono text-zinc-400">
                        <span className="text-white font-bold block mb-1">Latency SLA:</span>
                        Sub-second processing throughput backed by asynchronous FastAPI and optimized vector/time-series indexing.
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 4: CHALLENGES & IMPLEMENTATION */}
              {activeTab === 'challenges' && (
                <motion.div
                  key="challenges"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-zinc-900 border border-white/10 rounded-sm">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#ff4d00] uppercase font-bold mb-3">
                        <ShieldAlert className="w-4 h-4" />
                        <span>Core Engineering Challenges Overcome</span>
                      </div>
                      <ul className="space-y-3 text-xs md:text-sm font-space text-zinc-300">
                        {currentProject.challenges.map((ch, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-[#ff4d00] font-mono font-bold mt-0.5">0{i + 1}.</span>
                            <span>{ch}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-6 bg-zinc-900 border border-white/10 rounded-sm">
                      <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase font-bold mb-3">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Implementation Methodology</span>
                      </div>
                      <ul className="space-y-3 text-xs md:text-sm font-space text-zinc-300">
                        {currentProject.implementationDetails.map((imp, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="text-emerald-400 font-mono font-bold mt-0.5">✓</span>
                            <span>{imp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

        {/* FULLSCREEN CINEMA SHOWCASE MODAL */}
        <AnimatePresence>
          {isFullscreenModalOpen && (
            <div className="fixed inset-0 z-[9995] flex items-center justify-center p-2 sm:p-6 bg-black/90 backdrop-blur-xl overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative w-full max-w-6xl my-auto bg-zinc-950 border border-white/20 rounded-sm p-6 sm:p-10 shadow-2xl space-y-6"
              >
                <button
                  onClick={() => setIsFullscreenModalOpen(false)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-[#ff4d00] hover:text-black text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="border-b border-white/10 pb-4">
                  <div className="text-xs font-mono text-[#ff4d00] uppercase font-bold mb-1">
                    CINEMA CASE STUDY // {currentProject.category}
                  </div>
                  <h3 className="font-headline text-3xl sm:text-5xl text-white">
                    {currentProject.title}
                  </h3>
                  <p className="text-zinc-400 font-space text-sm">
                    {currentProject.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                  <div className="aspect-video bg-black rounded-sm overflow-hidden border border-white/10">
                    <img src={currentProject.images.hero} alt={currentProject.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-4 text-xs sm:text-sm font-space text-zinc-300">
                    <div>
                      <span className="text-xs font-mono text-[#ff4d00] uppercase font-bold block mb-1">Problem & Objective</span>
                      <p>{currentProject.problemStatement}</p>
                    </div>
                    <div>
                      <span className="text-xs font-mono text-[#ff4d00] uppercase font-bold block mb-1">Architectural Solution</span>
                      <p>{currentProject.overview}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {currentProject.techStack.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono">
                  <span className="text-zinc-500">AUTHOR: SANGIDI SAI SUSHANTH REDDY</span>
                  <a
                    href={currentProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#ff4d00] text-black font-space font-bold rounded-sm hover:bg-[#ff661a]"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository on GitHub</span>
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

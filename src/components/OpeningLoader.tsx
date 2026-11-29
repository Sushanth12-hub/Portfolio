import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OpeningLoaderProps {
  onComplete: () => void;
}

export const OpeningLoader: React.FC<OpeningLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING TELEMETRY STREAM');

  useEffect(() => {
    const statuses = [
      'INITIALIZING TELEMETRY STREAM...',
      'CALIBRATING 3D SHADER CORE...',
      'INGESTING MRPL EVIDENCE PIPELINES...',
      'SYNCHRONIZING DETERMINISTIC AGENTS...',
      'SYSTEM ONLINE. WELCOME.'
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 350);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 9) + 4;
        const bounded = Math.min(next, 100);
        const statusIdx = Math.min(Math.floor((bounded / 100) * statuses.length), statuses.length - 1);
        setStatusText(statuses[statusIdx]);
        return bounded;
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -40, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
        className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#0a0a0a] text-white p-6 md:p-12 select-none overflow-hidden"
      >
        {/* Top Header metadata */}
        <div className="flex justify-between items-center text-xs font-mono text-zinc-500 uppercase tracking-widest border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff4d00] animate-pulse" />
            <span>SANGIDI SAI SUSHANTH REDDY</span>
          </div>
          <div className="hidden sm:block">PORTFOLIO PROTOCOL // 2026.01</div>
          <div>HYDERABAD [17.3850° N]</div>
        </div>

        {/* Center Animated Monogram & Identity */}
        <div className="my-auto flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative mb-6"
          >
            {/* Geometric Monogram Box */}
            <div className="w-28 h-28 md:w-36 md:h-36 border-2 border-[#ff4d00] flex items-center justify-center relative group overflow-hidden bg-zinc-950">
              <span className="font-headline text-6xl md:text-8xl tracking-tighter text-white font-bold select-none">
                SR
              </span>
              <div
                className="absolute inset-0 bg-[#ff4d00] mix-blend-difference transition-transform duration-100 ease-out"
                style={{ transform: `scaleY(${1 - progress / 100})`, transformOrigin: 'top' }}
              />
            </div>
            {/* Decorative Corner crosshairs */}
            <span className="absolute -top-2 -left-2 text-[#ff4d00] text-xs font-mono">+</span>
            <span className="absolute -top-2 -right-2 text-[#ff4d00] text-xs font-mono">+</span>
            <span className="absolute -bottom-2 -left-2 text-[#ff4d00] text-xs font-mono">+</span>
            <span className="absolute -bottom-2 -right-2 text-[#ff4d00] text-xs font-mono">+</span>
          </motion.div>

          <h2 className="font-headline text-2xl md:text-4xl tracking-wider text-zinc-200">
            SUSHANTH REDDY
          </h2>
          <p className="text-xs md:text-sm font-mono text-[#ff4d00] uppercase tracking-widest mt-1">
            Software Engineering × Autonomous AI
          </p>
        </div>

        {/* Bottom Progress Bar & Telemetry */}
        <div className="space-y-3">
          <div className="flex justify-between items-end font-mono text-xs md:text-sm">
            <div className="text-zinc-400 flex items-center gap-2">
              <span className="text-[#ff4d00]">&gt;</span>
              <span>{statusText}</span>
            </div>
            <div className="text-right">
              <span className="font-headline text-2xl md:text-4xl text-[#ff4d00] tabular-nums font-bold">
                {progress}%
              </span>
            </div>
          </div>

          <div className="w-full h-1.5 bg-zinc-900 overflow-hidden relative border border-white/10">
            <motion.div
              className="h-full bg-[#ff4d00]"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-600 uppercase">
            <span>VNR VJIET / COMPUTER SCIENCE</span>
            <button
              onClick={onComplete}
              className="text-zinc-400 hover:text-[#ff4d00] transition-colors underline cursor-pointer"
            >
              [SKIP INTRO]
            </button>
            <span>DETERMINISTIC SYSTEMS</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

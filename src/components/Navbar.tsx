import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Live Hyderabad IST Clock
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setTimeStr(new Intl.DateTimeFormat('en-GB', options).format(now) + ' IST');
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(clockInterval);
    };
  }, []);

  const toggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  const navLinks = [
    { label: 'WORKS', href: '#works' },
    { label: 'ARSENAL', href: '#arsenal' },
    { label: 'PROCESS', href: '#process' },
    { label: 'JOURNEY', href: '#journey' },
    { label: 'CREED', href: '#creed' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0a]/85 backdrop-blur-md border-b border-white/10 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Monogram & Status */}
        <a
          href="#"
          onMouseEnter={() => sound.playHover()}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 bg-[#ff4d00] text-black font-headline text-xl font-bold flex items-center justify-center rounded-sm transition-transform duration-300 group-hover:scale-105">
            SR
          </div>
          <div className="flex flex-col">
            <span className="font-headline tracking-wider text-sm md:text-base text-white group-hover:text-[#ff4d00] transition-colors">
              SUSHANTH REDDY
            </span>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>HYDERABAD // AVAILABLE</span>
            </div>
          </div>
        </a>

        {/* Center Nav Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-widest text-zinc-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
              className="hover:text-[#ff4d00] transition-colors relative py-1 group"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#ff4d00] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right Actions: Clock, Sound Toggle & CTA */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Live IST Clock */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-400">
            <span className="text-[#ff4d00]">●</span>
            <span>{timeStr || 'HYDERABAD'}</span>
          </div>

          {/* Audio Synthesizer Toggle */}
          <button
            onClick={toggleSound}
            aria-label={isMuted ? 'Unmute tactical audio' : 'Mute tactical audio'}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer"
            title={isMuted ? 'Enable Sound FX' : 'Mute Sound FX'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-zinc-400" /> : <Volume2 className="w-4 h-4 text-[#ff4d00]" />}
          </button>

          {/* Start A Project CTA */}
          <button
            onClick={() => {
              sound.playClick();
              onContactClick();
            }}
            onMouseEnter={() => sound.playHover()}
            className="flex items-center gap-2 px-4 py-2 bg-[#ff4d00] hover:bg-[#ff661a] text-black font-space font-bold text-xs uppercase tracking-wider rounded-sm transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-[0_0_20px_rgba(255,77,0,0.35)] cursor-pointer"
          >
            <span>GET IN TOUCH</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

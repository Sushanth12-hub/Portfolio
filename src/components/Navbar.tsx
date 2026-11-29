import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, ArrowUpRight, Menu, X } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [timeStr, setTimeStr] = useState('');
  const [activeSection, setActiveSection] = useState<string>('about');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { number: '01', label: 'ABOUT', href: '#about', id: 'about' },
    { number: '02', label: 'ENGINEERING', href: '#constellation', id: 'constellation' },
    { number: '03', label: 'DSA ARENA', href: '#dsa-arena', id: 'dsa-arena' },
    { number: '04', label: 'PROJECTS', href: '#works', id: 'works' },
    { number: '05', label: 'EXPERIENCE', href: '#journey', id: 'journey' },
    { number: '06', label: 'GITHUB', href: '#github-universe', id: 'github-universe' },
    { number: '07', label: 'CONTACT', href: '#contact', id: 'contact', isAction: true },
  ];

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

    // Active Section Observer
    const sectionIds = ['about', 'constellation', 'dsa-arena', 'works', 'journey', 'github-universe', 'creed'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveSection(id);
              }
            });
          },
          { threshold: 0.25, rootMargin: '-80px 0px -40% 0px' }
        );
        observer.observe(element);
        observers.push(observer);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(clockInterval);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const toggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  const handleNavClick = (link: typeof navLinks[0]) => {
    sound.playClick();
    if (link.isAction) {
      onContactClick();
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 py-3'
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
            <div className="w-9 h-9 bg-[#ff4d00] text-black font-headline text-xl font-bold flex items-center justify-center rounded-sm transition-transform duration-300 group-hover:scale-105 shadow-[0_0_15px_rgba(255,77,0,0.4)]">
              SR
            </div>
            <div className="flex flex-col">
              <span className="font-headline tracking-wider text-sm md:text-base text-white group-hover:text-[#ff4d00] transition-colors">
                SUSHANTH REDDY
              </span>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>PORTFOLIO 2.0 // ONLINE</span>
              </div>
            </div>
          </a>

          {/* Numbered Minimal Nav Links (Desktop) */}
          <nav className="hidden xl:flex items-center gap-6 text-[11px] font-mono tracking-wider text-zinc-400">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.number}
                  href={link.href}
                  onMouseEnter={() => sound.playHover()}
                  onClick={(e) => {
                    if (link.isAction) {
                      e.preventDefault();
                      handleNavClick(link);
                    } else {
                      sound.playClick();
                    }
                  }}
                  className={`relative py-1 flex items-center gap-1.5 transition-colors cursor-pointer group ${
                    isActive ? 'text-white font-semibold' : 'hover:text-zinc-200'
                  }`}
                >
                  <span className={`text-[9px] ${isActive ? 'text-[#ff4d00]' : 'text-zinc-500 group-hover:text-[#ff4d00]'}`}>
                    {link.number}
                  </span>
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#ff4d00] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Clock, Audio Toggle, CTA, and Mobile Hamburger */}
          <div className="flex items-center gap-3 md:gap-4">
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

            {/* Quick Contact CTA */}
            <button
              onClick={() => {
                sound.playClick();
                onContactClick();
              }}
              onMouseEnter={() => sound.playHover()}
              className="hidden lg:flex items-center gap-2 px-4 py-2 bg-[#ff4d00] hover:bg-[#ff661a] text-black font-space font-bold text-xs uppercase tracking-wider rounded-sm transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-[0_0_20px_rgba(255,77,0,0.35)] cursor-pointer"
            >
              <span>CONNECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Mobile Menu Hamburger Toggle */}
            <button
              onClick={() => {
                sound.playSwitch();
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              className="xl:hidden p-2 rounded-sm bg-white/5 border border-white/10 text-white cursor-pointer hover:bg-white/10"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 text-[#ff4d00]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl xl:hidden flex flex-col justify-between pt-24 pb-8 px-6">
          <div className="space-y-4">
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 border-b border-white/10 pb-2">
              NAVIGATION PROTOCOL 2.0
            </div>
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.number}
                  href={link.href}
                  onClick={(e) => {
                    if (link.isAction) {
                      e.preventDefault();
                    }
                    handleNavClick(link);
                  }}
                  className="flex items-center justify-between p-3 border border-white/10 rounded-sm hover:border-[#ff4d00] hover:bg-[#ff4d00]/10 transition-colors"
                >
                  <span className="font-headline text-2xl text-white tracking-wide">{link.label}</span>
                  <span className="font-mono text-xs text-[#ff4d00]">{link.number} // &gt;</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-2 text-xs font-mono text-zinc-400">
            <div className="flex justify-between">
              <span>LOCATION:</span>
              <span className="text-white">HYDERABAD, INDIA</span>
            </div>
            <div className="flex justify-between">
              <span>LOCAL TIME:</span>
              <span className="text-[#ff4d00]">{timeStr}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MapPin, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { sound } from '../utils/audio';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playChime();
    setSubmitted(true);
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d00', '#ffffff', '#27272a']
    });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    sound.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-zinc-950 border border-white/20 rounded-sm shadow-2xl p-6 sm:p-10 z-10 overflow-hidden"
          >
            {/* Top Orange Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#ff4d00]" />

            {/* Close Button */}
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="mb-8">
              <div className="text-xs font-mono text-[#ff4d00] uppercase tracking-widest font-bold mb-2">
                INITIATE COLLABORATION // DIRECT CHANNEL
              </div>
              <h3 className="font-headline text-3xl sm:text-4xl text-white tracking-wide">
                START A CONVERSATION
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-space mt-1">
                Reach out for high-impact software engineering, AI agent architectures, or project inquiries.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-zinc-900 border border-[#ff4d00]/40 rounded-sm text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#ff4d00] text-black font-bold flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <h4 className="font-headline text-2xl text-white">TRANSMISSION RECEIVED</h4>
                <p className="text-xs sm:text-sm font-space text-zinc-300">
                  Thank you, <span className="text-[#ff4d00] font-bold">{formState.name}</span>. You can also connect directly via email at{' '}
                  <span className="text-white underline">{PERSONAL_INFO.email}</span>.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="mt-4 px-6 py-2 bg-[#ff4d00] text-black font-space font-bold text-xs uppercase tracking-wider rounded-sm cursor-pointer"
                >
                  CLOSE WINDOW
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Elena Rostova"
                    className="w-full px-4 py-2.5 bg-zinc-900 border border-white/10 rounded-sm text-white text-sm font-space focus:border-[#ff4d00] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="e.g. elena@company.com"
                    className="w-full px-4 py-2.5 bg-zinc-900 border border-white/10 rounded-sm text-white text-sm font-space focus:border-[#ff4d00] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    Project Brief / Inquiry
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Describe your engineering objective, role, or technical scope..."
                    className="w-full px-4 py-2.5 bg-zinc-900 border border-white/10 rounded-sm text-white text-sm font-space focus:border-[#ff4d00] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#ff4d00]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied to clipboard' : 'Copy direct email'}</span>
                  </button>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 bg-[#ff4d00] hover:bg-[#ff661a] text-black font-space font-bold text-xs uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <span>TRANSMIT BRIEF</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            {/* Direct Channels Footer */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-500">
              <div className="flex items-center gap-4">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-[#ff4d00]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-[#ff4d00]" />
                  <span>LinkedIn</span>
                </a>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-[#ff4d00]" />
                <span>Hyderabad, India (IST)</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'image' | 'drag'>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable custom cursor on non-touch screens
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a, input, [role="button"], .interactive-cursor');
      const inspectImage = target.closest('[data-cursor="inspect"]');
      const dragArea = target.closest('[data-cursor="drag"]');

      if (inspectImage) {
        setCursorType('image');
        setCursorLabel('VIEW');
      } else if (dragArea) {
        setCursorType('drag');
        setCursorLabel('DRAG');
      } else if (interactive) {
        setCursorType('pointer');
        setCursorLabel('');
      } else {
        setCursorType('default');
        setCursorLabel('');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    let animationId: number;
    const animateTrail = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      setTrailPos({ x: currentX, y: currentY });
      animationId = requestAnimationFrame(animateTrail);
    };
    animationId = requestAnimationFrame(animateTrail);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-200">
      {/* Inner Precision Dot */}
      <div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#ff4d00] transition-transform duration-75 ease-out shadow-[0_0_10px_#ff4d00]"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${cursorType === 'pointer' ? 0.5 : 1})`,
        }}
      />

      {/* Trailing Physics Ring */}
      <div
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff4d00]/70 flex items-center justify-center transition-all duration-300 ease-out ${
          cursorType === 'pointer'
            ? 'w-12 h-12 bg-[#ff4d00]/15 border-[#ff4d00] backdrop-blur-[1px]'
            : cursorType === 'image'
            ? 'w-16 h-16 bg-[#ff4d00]/25 border-[#ff4d00] text-black font-bold text-[10px]'
            : cursorType === 'drag'
            ? 'w-14 h-14 bg-white/10 border-white/50 text-white font-mono text-[9px]'
            : 'w-7 h-7 bg-transparent border-white/30'
        }`}
        style={{
          transform: `translate3d(${trailPos.x}px, ${trailPos.y}px, 0)`,
        }}
      >
        {cursorLabel && (
          <span className="font-mono uppercase tracking-widest text-[#ff4d00] font-bold text-[9px]">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
};

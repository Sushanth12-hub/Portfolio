import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'image' | 'drag' | 'explore'>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable on touch devices
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let dotX = -100;
    let dotY = -100;

    let currentCursorType = 'default';
    let currentLabel = '';

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const inspectImage = target.closest('[data-cursor="inspect"]');
      const dragArea = target.closest('[data-cursor="drag"]');
      const exploreArea = target.closest('[data-cursor="explore"]');
      const interactive = target.closest('button, a, input, [role="button"], .interactive-cursor');

      let nextType: 'default' | 'pointer' | 'image' | 'drag' | 'explore' = 'default';
      let nextLabel = '';

      if (inspectImage) {
        nextType = 'image';
        nextLabel = 'INSPECT';
      } else if (dragArea) {
        nextType = 'drag';
        nextLabel = 'ORBIT';
      } else if (exploreArea) {
        nextType = 'explore';
        nextLabel = 'EXPLORE';
      } else if (interactive) {
        nextType = 'pointer';
        nextLabel = '';
      }

      if (nextType !== currentCursorType || nextLabel !== currentLabel) {
        currentCursorType = nextType;
        currentLabel = nextLabel;
        setCursorType(nextType);
        setCursorLabel(nextLabel);
      }
    };

    const handleMouseLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const handleMouseEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = '1';
      if (ringRef.current) ringRef.current.style.opacity = '1';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    let animationId: number;
    const render = () => {
      // Direct DOM updates: zero React re-renders on pure coordinate changes!
      dotX = targetX;
      dotY = targetY;

      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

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
      {/* Precision Instant Dot (GPU-accelerated translate3d) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#ff4d00] will-change-transform shadow-[0_0_12px_#ff4d00]"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />

      {/* Trailing Inertial Physics Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border will-change-transform flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-out ${
          cursorType === 'pointer'
            ? 'w-12 h-12 bg-[#ff4d00]/15 border-[#ff4d00] shadow-[0_0_20px_rgba(255,77,0,0.3)]'
            : cursorType === 'image'
            ? 'w-18 h-18 bg-[#ff4d00]/25 border-[#ff4d00] text-black font-bold backdrop-blur-[1px]'
            : cursorType === 'drag' || cursorType === 'explore'
            ? 'w-16 h-16 bg-white/10 border-white/50 text-white font-mono backdrop-blur-[1px]'
            : 'w-7 h-7 bg-transparent border-white/30'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        {cursorLabel && (
          <span className="font-mono uppercase tracking-widest text-[#ff4d00] font-bold text-[9px] select-none">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
};

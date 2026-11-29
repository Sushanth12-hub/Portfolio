import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Orbit, CheckCircle2 } from 'lucide-react';
import { CONSTELLATION_NODES } from '../data/portfolioData';
import type { ConstellationNode } from '../types';
import { sound } from '../utils/audio';

export const EngineeringConstellation: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ConstellationNode | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isOrbiting, setIsOrbiting] = useState(true);

  const categories = [
    'ALL',
    'Core Languages',
    'Systems & DSA',
    'Web & Frameworks',
    'AI & Intelligence',
    'Tools & DevOps'
  ];

  // 3D Canvas Orbital Physics Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angleX = 0.2;
    let angleY = 0;
    let targetAngleX = 0.2;
    let targetAngleY = 0;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 900);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse orbital control
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) {
        // Subtle tilt when hovering
        const rect = canvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / width - 0.5;
        const ny = (e.clientY - rect.top) / height - 0.5;
        targetAngleY = nx * 0.8;
        targetAngleX = -ny * 0.8;
        return;
      }
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      targetAngleY += dx * 0.005;
      targetAngleX += dy * 0.005;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // 3D Node Projector Math
    const fov = 380;
    const project = (x: number, y: number, z: number) => {
      // Rotate Y
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;

      // Rotate X
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      // Perspective Scale
      const scale = fov / (fov + z2 + 350);
      const projX = width / 2 + x1 * scale * 75;
      const projY = height / 2 + y2 * scale * 75;

      return { x: projX, y: projY, z: z2, scale };
    };

    let tick = 0;

    const render = () => {
      tick++;
      if (isOrbiting && !isDragging) {
        angleY += 0.0035;
      }
      angleX += (targetAngleX - angleX) * 0.05;
      angleY += (targetAngleY - angleY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Project all nodes
      const projectedNodes = CONSTELLATION_NODES.map((node) => {
        // Slight subtle orbital oscillation per node
        const oscY = Math.sin(tick * 0.02 + node.x) * 0.15;
        const p = project(node.x, node.y + oscY, node.z);
        return { ...node, px: p.x, py: p.y, pz: p.z, scale: p.scale };
      });

      // Sort by depth (Z-index back to front)
      projectedNodes.sort((a, b) => a.pz - b.pz);

      // 1. Draw glowing connecting lines
      projectedNodes.forEach((node) => {
        node.connections.forEach((connId) => {
          const target = projectedNodes.find((n) => n.id === connId);
          if (!target) return;

          const isConnectedToHover =
            hoveredNodeId === node.id || hoveredNodeId === target.id;
          const isCategoryMatch =
            activeCategory === 'ALL' ||
            node.category === activeCategory ||
            target.category === activeCategory;

          ctx.beginPath();
          ctx.moveTo(node.px, node.py);
          ctx.lineTo(target.px, target.py);

          if (isConnectedToHover) {
            ctx.strokeStyle = '#ff4d00';
            ctx.lineWidth = 2.2;
            ctx.globalAlpha = 0.85;
          } else if (isCategoryMatch) {
            ctx.strokeStyle = 'rgba(255, 77, 0, 0.22)';
            ctx.lineWidth = 1;
            ctx.globalAlpha = 0.55;
          } else {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 0.6;
            ctx.globalAlpha = 0.2;
          }

          ctx.stroke();
          ctx.globalAlpha = 1.0;
        });
      });

      // 2. Draw 3D Spherical Nodes
      projectedNodes.forEach((node) => {
        const isHovered = hoveredNodeId === node.id;
        const isSelected = selectedNode?.id === node.id;
        const isCore = node.id === 'sushanth-core';
        const isCategoryMatch = activeCategory === 'ALL' || node.category === activeCategory;

        const baseRadius = isCore ? 20 : 13;
        const radius = Math.max(6, baseRadius * node.scale * (isHovered ? 1.3 : 1));

        // Node Glow Ring
        if (isHovered || isSelected || isCore) {
          ctx.beginPath();
          ctx.arc(node.px, node.py, radius + 8, 0, Math.PI * 2);
          ctx.fillStyle = isCore ? 'rgba(255, 77, 0, 0.25)' : 'rgba(255, 77, 0, 0.35)';
          ctx.fill();
        }

        // Main Node Circle
        ctx.beginPath();
        ctx.arc(node.px, node.py, radius, 0, Math.PI * 2);

        if (isCore) {
          ctx.fillStyle = '#ff4d00';
        } else if (isHovered || isSelected) {
          ctx.fillStyle = '#ffffff';
        } else if (isCategoryMatch) {
          ctx.fillStyle = '#18181b';
          ctx.strokeStyle = '#ff4d00';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          ctx.fillStyle = '#09090b';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.fill();

        // Node Label Typography
        if (node.scale > 0.65 || isHovered || isCore) {
          ctx.font = `${isCore ? 'bold 11px' : '10px'} 'JetBrains Mono', monospace`;
          ctx.fillStyle = isHovered || isCore ? '#ff4d00' : isCategoryMatch ? '#d4d4d8' : '#52525b';
          ctx.textAlign = 'center';
          ctx.fillText(node.name, node.px, node.py + radius + 14);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Canvas click detection for opening node info
    const onCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      let found: ConstellationNode | null = null;
      projectedNodes.forEach((node) => {
        const dist = Math.hypot(node.px - clickX, node.py - clickY);
        if (dist < 25) {
          found = node;
        }
      });

      if (found) {
        sound.playClick();
        setSelectedNode(found);
      }
    };

    // Canvas hover detection for interactive highlighting
    const onCanvasHover = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const hoverX = e.clientX - rect.left;
      const hoverY = e.clientY - rect.top;

      let foundId: string | null = null;
      projectedNodes.forEach((node) => {
        const dist = Math.hypot(node.px - hoverX, node.py - hoverY);
        if (dist < 22) {
          foundId = node.id;
        }
      });

      if (foundId !== hoveredNodeId) {
        if (foundId) sound.playHover();
        setHoveredNodeId(foundId);
      }
    };

    canvas.addEventListener('click', onCanvasClick);
    canvas.addEventListener('mousemove', onCanvasHover);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      canvas.removeEventListener('click', onCanvasClick);
      canvas.removeEventListener('mousemove', onCanvasHover);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeCategory, hoveredNodeId, isOrbiting, selectedNode]);

  // Projected nodes reference helper
  const projectedNodes = CONSTELLATION_NODES.map((n) => ({
    ...n,
    px: 0,
    py: 0,
    pz: 0,
    scale: 1
  }));

  return (
    <section id="constellation" className="py-24 md:py-36 bg-[#0a0a0a] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#ff4d00] uppercase tracking-widest mb-3">
              <span>02 / 07</span>
              <span className="w-8 h-[1px] bg-[#ff4d00]" />
              <span>INTERACTIVE 3D KNOWLEDGE GRAPH</span>
            </div>
            <h2 className="font-headline text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white select-none">
              ENGINEERING CONSTELLATION
            </h2>
          </div>

          <p className="max-w-md text-zinc-400 font-space text-sm md:text-base leading-relaxed">
            An interconnected topology of core computer science fundamentals, low-level languages, and production AI agent pipelines. Drag to rotate or click any node to inspect.
          </p>
        </div>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  sound.playClick();
                  setActiveCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#ff4d00] text-black font-bold shadow-md'
                    : 'bg-zinc-950 border border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOrbiting(!isOrbiting)}
              className="px-3 py-1.5 rounded-sm bg-white/5 border border-white/10 hover:border-white/20 text-zinc-300 font-mono text-xs flex items-center gap-2 cursor-pointer"
            >
              <Orbit className={`w-3.5 h-3.5 ${isOrbiting ? 'text-[#ff4d00] animate-spin' : 'text-zinc-500'}`} />
              <span>{isOrbiting ? 'AUTO-ORBIT: ON' : 'AUTO-ORBIT: PAUSED'}</span>
            </button>
          </div>
        </div>

        {/* 3D Visualizer Canvas Container */}
        <div
          data-cursor="drag"
          className="relative w-full h-[520px] md:h-[620px] bg-zinc-950 border border-white/15 rounded-sm overflow-hidden shadow-2xl group"
        >
          {/* Subtle Grid Canvas Background */}
          <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

          {/* Interactive HTML5 Canvas */}
          <canvas
            ref={canvasRef}
            className="w-full h-full cursor-grab active:cursor-grabbing block"
          />

          {/* Canvas Bottom HUD Instructions */}
          <div className="absolute bottom-4 left-4 z-10 flex items-center gap-3 text-[11px] font-mono text-zinc-500 pointer-events-none">
            <div className="flex items-center gap-1.5 bg-black/75 px-3 py-1 rounded-sm border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d00]" />
              <span>DRAG TO ROTATE 3D PERSPECTIVE</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 bg-black/75 px-3 py-1 rounded-sm border border-white/10">
              <span>CLICK NODE TO INSPECT DETAILS</span>
            </div>
          </div>

          {/* Node count chip */}
          <div className="absolute top-4 right-4 z-10 bg-black/75 px-3 py-1 rounded-sm border border-white/10 text-[11px] font-mono text-[#ff4d00] pointer-events-none">
            12 ACTIVE SATELLITE NODES // 1 CORE
          </div>
        </div>

        {/* Selected Node Technical Inspection Drawer / Modal */}
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.3 }}
              className="mt-6 p-6 md:p-8 bg-zinc-950 border border-[#ff4d00]/50 rounded-sm shadow-2xl relative"
            >
              <button
                onClick={() => {
                  sound.playClick();
                  setSelectedNode(null);
                }}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close panel"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#ff4d00] text-black font-headline text-xl font-bold flex items-center justify-center">
                    {selectedNode.symbol}
                  </div>
                  <div>
                    <h3 className="font-headline text-3xl text-white tracking-wide">
                      {selectedNode.name}
                    </h3>
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <span className="text-[#ff4d00] font-bold">{selectedNode.category}</span>
                      <span>•</span>
                      <span>Level: {selectedNode.level}</span>
                    </div>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 font-bold uppercase self-start md:self-auto">
                  VERIFIED IMPLEMENTATION
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-4">
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                    Experience & Theoretical Grounding
                  </h4>
                  <p className="text-zinc-200 font-space text-sm md:text-base leading-relaxed">
                    {selectedNode.experienceSummary}
                  </p>

                  <h4 className="text-xs font-mono text-[#ff4d00] uppercase tracking-wider pt-2">
                    Key Technical Capabilities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedNode.keyCapabilities.map((cap, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 bg-zinc-900 border border-white/10 rounded-xs text-xs font-space text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ff4d00] shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5 p-5 bg-zinc-900 border border-white/10 rounded-sm flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3">
                      Associated Production Implementations
                    </h4>
                    <ul className="space-y-2 text-xs font-space text-zinc-200">
                      {selectedNode.associatedProjects.map((proj, i) => (
                        <li key={i} className="flex items-center gap-2 border-b border-white/5 pb-2">
                          <span className="text-[#ff4d00] font-mono">&gt;</span>
                          <span className="font-semibold">{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#works"
                    onClick={() => {
                      sound.playClick();
                      setSelectedNode(null);
                    }}
                    className="mt-6 flex items-center justify-between px-4 py-2 bg-[#ff4d00] hover:bg-[#ff661a] text-black font-space font-bold text-xs uppercase tracking-wider rounded-sm transition-all"
                  >
                    <span>Inspect In Project Laboratory</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

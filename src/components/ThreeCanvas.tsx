import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { sound } from '../utils/audio';

interface ThreeCanvasProps {
  className?: string;
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'sculpture' | 'neural' | 'poly'>('sculpture');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Dimensions
    const width = mount.clientWidth || window.innerWidth;
    const height = mount.clientHeight || window.innerHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Group for objects
    const group = new THREE.Group();
    scene.add(group);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const orangePointLight = new THREE.PointLight(0xff4d00, 4, 25);
    orangePointLight.position.set(4, 3, 4);
    scene.add(orangePointLight);

    const coolRimLight = new THREE.PointLight(0x71717a, 2, 20);
    coolRimLight.position.set(-4, -3, -2);
    scene.add(coolRimLight);

    // 1. Sculpture Mode Objects
    const torusKnotGeo = new THREE.TorusKnotGeometry(1.6, 0.42, 120, 24, 2, 3);
    const torusKnotMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      metalness: 0.92,
      roughness: 0.18,
      wireframe: false,
    });
    const torusMesh = new THREE.Mesh(torusKnotGeo, torusKnotMat);

    // Wireframe Cage
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xff4d00,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(torusKnotGeo, wireMat);
    wireMesh.scale.set(1.03, 1.03, 1.03);

    // 2. Neural Constellation Mode (Icosahedron & points)
    const icoGeo = new THREE.IcosahedronGeometry(2.1, 2);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: true,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);

    // 3. Particle Starfield
    const particlesCount = 350;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 16;
      posArray[i + 1] = (Math.random() - 0.5) * 16;
      posArray[i + 2] = (Math.random() - 0.5) * 10;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.045,
      color: 0xff4d00,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesMesh);

    // Set initial active object
    group.add(torusMesh);
    group.add(wireMesh);

    // Mouse Tracking with Inertia
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = x * 0.7;
      mouse.targetY = y * 0.7;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Scroll Integration
    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Group rotation linked to mouse + continuous motion + scroll
      group.rotation.x = mouse.y * 0.8 + Math.sin(time * 0.4) * 0.2 + scrollY * 0.0006;
      group.rotation.y = mouse.x * 0.8 + time * 0.35 + scrollY * 0.0008;

      // Pulse orange point light
      orangePointLight.intensity = 3.5 + Math.sin(time * 2) * 1.2;
      orangePointLight.position.x = Math.sin(time) * 4;
      orangePointLight.position.y = Math.cos(time * 0.8) * 3;

      // Slowly rotate particle field
      particlesMesh.rotation.y = time * 0.04;
      particlesMesh.rotation.x = -time * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    // Mode changer function exposed via ref or internal state listener
    const updateMode = (newMode: 'sculpture' | 'neural' | 'poly') => {
      group.clear();
      if (newMode === 'sculpture') {
        group.add(torusMesh);
        group.add(wireMesh);
      } else if (newMode === 'neural') {
        group.add(icoMesh);
        const coreGeo = new THREE.SphereGeometry(1.2, 16, 16);
        const coreMat = new THREE.MeshBasicMaterial({ color: 0xff4d00, wireframe: true, opacity: 0.5, transparent: true });
        group.add(new THREE.Mesh(coreGeo, coreMat));
      } else {
        const polyGeo = new THREE.OctahedronGeometry(2.0, 1);
        const polyMat = new THREE.MeshStandardMaterial({ color: 0x27272a, metalness: 0.95, roughness: 0.1 });
        const polyWire = new THREE.MeshBasicMaterial({ color: 0xff4d00, wireframe: true });
        group.add(new THREE.Mesh(polyGeo, polyMat));
        group.add(new THREE.Mesh(polyGeo, polyWire));
      }
    };

    // Store in window or local var for mode listener
    (mount as unknown as { __updateMode?: typeof updateMode }).__updateMode = updateMode;

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      torusKnotGeo.dispose();
      torusKnotMat.dispose();
      wireMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
    };
  }, []);

  const changeMode = (newMode: 'sculpture' | 'neural' | 'poly') => {
    setMode(newMode);
    sound.playSwitch();
    const mount = mountRef.current as unknown as { __updateMode?: (m: 'sculpture' | 'neural' | 'poly') => void };
    if (mount && mount.__updateMode) {
      mount.__updateMode(newMode);
    }
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Interactive Mode HUD Pills */}
      <div className={`absolute bottom-4 right-4 z-20 flex items-center gap-1.5 p-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`}>
        <span className="text-[10px] uppercase font-mono tracking-wider px-2 text-zinc-400">
          3D Core:
        </span>
        {(['sculpture', 'neural', 'poly'] as const).map((m) => (
          <button
            key={m}
            onClick={() => changeMode(m)}
            className={`px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider rounded-full transition-all ${
              mode === m
                ? 'bg-[#ff4d00] text-black font-bold shadow-md'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {m === 'sculpture' ? 'KINETIC' : m === 'neural' ? 'NEURAL' : 'POLY'}
          </button>
        ))}
      </div>
    </div>
  );
};

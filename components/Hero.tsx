import React, { useEffect, useRef } from 'react';
import { ChevronRight, Play } from 'lucide-react';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use ref for mouse position to avoid re-renders during animation loop
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    // Handle high DPI displays for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    const initCanvas = () => {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    initCanvas();

    // 3D Particle System Configuration
    const particleCount = width < 768 ? 80 : 180; // Fewer particles on mobile
    const connectionDistance = width < 768 ? 80 : 120;
    const sphereRadius = width < 768 ? 150 : 280; 
    const particles: { x: number; y: number; z: number; baseColor: string }[] = [];

    // Initialize particles in a spherical volume
    for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos((Math.random() * 2) - 1);
        const r = Math.cbrt(Math.random()) * sphereRadius; // Uniform distribution

        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);
        
        const isAccent = Math.random() > 0.85;
        const isPurple = Math.random() > 0.85;
        let color = '#ffffff';
        if (isAccent) color = '#00f0ff';
        else if (isPurple) color = '#bd00ff';

        particles.push({ 
            x, y, z, 
            baseColor: color 
        });
    }

    let rotationX = 0;
    let rotationY = 0;
    let animId: number;

    const animate = () => {
        ctx.clearRect(0, 0, width, height);

        const cx = width / 2;
        const cy = height / 2;

        // Smooth rotation towards mouse position
        const targetRotY = mouseRef.current.x * 0.0001;
        const targetRotX = -mouseRef.current.y * 0.0001;
        
        rotationY += (targetRotY - rotationY) * 0.05 + 0.001; // Auto-rotate slowly
        rotationX += (targetRotX - rotationX) * 0.05;

        const projectedPoints: { x: number, y: number, z: number, color: string, scale: number }[] = [];

        // 1. Rotate and Project 3D points to 2D
        for (let i = 0; i < particles.length; i++) {
            let { x, y, z } = particles[i];

            // Rotation Matrices
            const cosY = Math.cos(rotationY);
            const sinY = Math.sin(rotationY);
            let x1 = x * cosY - z * sinY;
            let z1 = z * cosY + x * sinY;

            const cosX = Math.cos(rotationX);
            const sinX = Math.sin(rotationX);
            let y2 = y * cosX - z1 * sinX;
            let z2 = z1 * cosX + y * sinX;

            // Perspective Projection
            const fov = 800; 
            const scale = fov / (fov + z2);
            const x2d = x1 * scale + cx;
            const y2d = y2 * scale + cy;

            // Only draw if in front of camera (roughly)
            if (z2 > -fov) {
                projectedPoints.push({ 
                    x: x2d, 
                    y: y2d, 
                    z: z2, 
                    color: particles[i].baseColor, 
                    scale 
                });
            }
        }

        // 2. Draw Connections (Constellations)
        ctx.lineWidth = 0.5;
        for (let i = 0; i < projectedPoints.length; i++) {
            for (let j = i + 1; j < projectedPoints.length; j++) {
                const p1 = projectedPoints[i];
                const p2 = projectedPoints[j];
                
                // Check 2D distance for visual connections
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.sqrt(dx*dx + dy*dy);

                if (dist < connectionDistance) {
                     const opacity = (1 - dist / connectionDistance) * 0.15;
                     ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                     ctx.beginPath();
                     ctx.moveTo(p1.x, p1.y);
                     ctx.lineTo(p2.x, p2.y);
                     ctx.stroke();
                }
            }
        }

        // 3. Draw Particles
        for (let i = 0; i < projectedPoints.length; i++) {
            const p = projectedPoints[i];
            // Depth opacity
            const alpha = Math.max(0.2, Math.min(1, p.scale)); // Simple depth cue

            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.5 * p.scale, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = alpha;
            ctx.fill();
            ctx.globalAlpha = 1;
        }

        animId = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e: MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        // Calculate mouse pos relative to center, clamped
        const x = e.clientX - rect.left - width / 2;
        const y = e.clientY - rect.top - height / 2;
        mouseRef.current = { x, y };
    };

    const handleResize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        initCanvas();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-brand-black perspective-1000">
      
      {/* 3D Particle Canvas Layer */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 pointer-events-none z-0"
        style={{ opacity: 0.7 }}
      />

      {/* Vignette & Noise Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/90 via-transparent to-brand-black z-0 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] z-0 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-0 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-brand-accent/30 bg-brand-accent/5 rounded-full text-brand-accent text-xs font-bold tracking-widest uppercase animate-fade-in-up backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
            Electronic Mushroom Division
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 tracking-tight drop-shadow-2xl">
            Создаем <br/>
            <span className="bg-gradient-to-r from-brand-accent to-brand-purple text-white px-2 pb-2 mt-2 inline-block">цифровые миры</span>,<br />
            которые работают <br />
            на бизнес.
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed md:border-l-2 md:border-brand-purple md:pl-6 backdrop-blur-sm p-4 md:p-0 rounded-sm mx-auto md:mx-0">
            XR-продакшн полного цикла. Unreal Engine 5, цифровые двойники и интерактивные экосистемы для лидеров рынка.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
            <a 
              href="#contact"
              className="group relative px-8 py-4 bg-brand-accent text-brand-black font-bold text-lg tracking-wide uppercase overflow-hidden rounded-sm shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Обсудить проект <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </a>
            
            <button 
              className="px-8 py-4 border border-white/20 text-white font-bold text-lg tracking-wide uppercase hover:bg-white/10 transition-colors rounded-sm flex items-center justify-center gap-3 backdrop-blur-md hover:border-brand-purple/50"
            >
              <Play className="w-5 h-5 fill-white" />
              Шоурил 2025
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce z-20">
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-accent to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
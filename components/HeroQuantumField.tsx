'use client';

import * as React from 'react';
import { useTheme } from './ThemeContext';
import { useReducedMotion } from 'motion/react';

interface QuantumParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life?: number; // for transient particles
  maxLife?: number;
  isCustom?: boolean;
}

export default function HeroQuantumField() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { theme, accentClass, isMounted } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  
  // Track mouse coordinates
  const mouseRef = React.useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    // Active state particle list
    let particles: QuantumParticle[] = [];
    const maxConstantParticles = 40;

    const resizeCanvas = () => {
      const container = containerRef.current;
      if (!container || !canvas) return;
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width;
      canvas.height = height;

      // Re-initialize standard background field particles
      particles = Array.from({ length: maxConstantParticles }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.15,
      }));
    };

    resizeCanvas();

    // Resize listener with ResizeObserver to correctly handle container sizes
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Capture mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;

      // Spawn transient virtual particles in real-time on movement (quantum vacuum excitations)
      if (Math.random() < 0.4) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.8 + 0.4;
        particles.push({
          x: mouseRef.current.x,
          y: mouseRef.current.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 2.5 + 1.5,
          alpha: 0.9,
          life: 0,
          maxLife: Math.random() * 80 + 40,
          isCustom: true,
        });
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const containerSection = containerRef.current;
    if (containerSection) {
      containerSection.addEventListener('mousemove', handleMouseMove);
      containerSection.addEventListener('mouseleave', handleMouseLeave);
    }

    // Animation loop (runs client-side only)
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const colorHex = isMounted ? accentClass.primary : '#4FD1C5';
      const mouse = mouseRef.current;

      // Draw entangled coordinate lines / web connections
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Update positions
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Wrap or handle boundaries for permanent ones
        if (!p1.isCustom) {
          if (p1.x < 0) p1.x = width;
          if (p1.x > width) p1.x = 0;
          if (p1.y < 0) p1.y = height;
          if (p1.y > height) p1.y = 0;
        }

        // Mouse gravity pull (weak effect to make particles react to mouse proximity)
        if (mouse.active) {
          const dx = mouse.x - p1.x;
          const dy = mouse.y - p1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const force = (150 - dist) / 1500;
            p1.vx += (dx / dist) * force * 0.15;
            p1.vy += (dy / dist) * force * 0.15;

            // clamp velocity to preserve peaceful feel
            const speed = Math.sqrt(p1.vx * p1.vx + p1.vy * p1.vy);
            if (speed > 1.2) {
              p1.vx = (p1.vx / speed) * 1.2;
              p1.vy = (p1.vy / speed) * 1.2;
            }
          }
        }

        // Draw connections between nearby particles (entanglements)
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 90) {
            const minAlpha = Math.min(p1.alpha, p2.alpha);
            const lineAlpha = (1 - dist / 90) * minAlpha * (theme === 'light' ? 0.35 : 0.2);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${parseInt(colorHex.slice(1,3), 16)}, ${parseInt(colorHex.slice(3,5), 16)}, ${parseInt(colorHex.slice(5,7), 16)}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Handle transient particles decay
        if (p1.isCustom && p1.life !== undefined && p1.maxLife !== undefined) {
          p1.life++;
          p1.alpha = (1 - p1.life / p1.maxLife) * 0.8;
          if (p1.life >= p1.maxLife) {
            particles.splice(i, 1);
            i--;
            continue;
          }
        }

        // Draw the dot
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${parseInt(colorHex.slice(1,3), 16)}, ${parseInt(colorHex.slice(3,5), 16)}, ${parseInt(colorHex.slice(5,7), 16)}, ${p1.alpha})`;
        ctx.fill();

        // Draw individual subtle glow for custom transient particle sparks
        if (p1.isCustom) {
          ctx.beginPath();
          ctx.arc(p1.x, p1.y, p1.radius * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${parseInt(colorHex.slice(1,3), 16)}, ${parseInt(colorHex.slice(3,5), 16)}, ${parseInt(colorHex.slice(5,7), 16)}, ${p1.alpha * 0.35})`;
          ctx.fill();
        }
      }

      // Draw simple link between mouse and nearest particle
      if (mouse.active) {
        let nearest: QuantumParticle | null = null;
        let minDist = 120;
        for (const p of particles) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < minDist) {
            minDist = dist;
            nearest = p;
          }
        }

        if (nearest) {
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(nearest.x, nearest.y);
          const lineAlpha = (1 - minDist / 120) * 0.25;
          ctx.strokeStyle = theme === 'light' ? `rgba(15, 23, 42, ${lineAlpha})` : `rgba(255, 255, 255, ${lineAlpha})`;
          ctx.lineWidth = 1;
          ctx.setLineDash([2, 3]);
          ctx.stroke();
          ctx.setLineDash([]); // clear dash
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (containerSection) {
        containerSection.removeEventListener('mousemove', handleMouseMove);
        containerSection.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [prefersReducedMotion, isMounted, theme, accentClass]);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full z-[1] select-none pointer-events-auto"
      style={{ touchAction: 'none' }}
    >
      <canvas ref={canvasRef} className="block w-full h-full pointer-events-none" />
    </div>
  );
}

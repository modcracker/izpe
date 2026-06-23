'use client';

import * as React from 'react';
import { useTheme } from './ThemeContext';
import { Activity } from 'lucide-react';

export default function QuantumConsole() {
  const { theme, themeClass, accentClass, isMounted } = useTheme();

  // Purely automated kinetic variables
  const [frequency, setFrequency] = React.useState<number>(4.2);
  const [pulseScale, setPulseScale] = React.useState<number>(1.0);
  const [isPerturbed, setIsPerturbed] = React.useState<boolean>(false);
  const [potentialEnergy, setPotentialEnergy] = React.useState<number>(0.038);

  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  // Auto-running simulation loop
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;
    let internalTime = 0;

    // Decay rate for spontaneous field excitations
    let localPulseScale = 1.0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;
      const centerY = h / 2;

      const activeColor = isMounted ? accentClass.primary : '#D97706';
      const isLight = theme === 'light';

      ctx.save();

      // 1. Draw elegant coordinate grid lines
      ctx.strokeStyle = isLight ? 'rgba(28, 22, 19, 0.04)' : 'rgba(236, 232, 226, 0.03)';
      ctx.lineWidth = 1;
      
      // Horizontal center axis
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(w, centerY);
      ctx.stroke();

      // Vertical helper grids (lab scale)
      const gridCount = 8;
      for (let i = 1; i < gridCount; i++) {
        const gridX = (w / gridCount) * i;
        ctx.beginPath();
        ctx.moveTo(gridX, 8);
        ctx.lineTo(gridX, h - 8);
        ctx.stroke();
      }

      // 2. Slow organic modulation of angular frequency to represent dynamic drift
      internalTime += 0.012;
      const slowFreq = 4.2 + Math.sin(internalTime * 0.3) * 1.5;
      setFrequency(slowFreq);

      // Occasional random spontaneous field fluctuation
      if (Math.random() < 0.003 && !isPerturbed) {
        setIsPerturbed(true);
        localPulseScale = 1.35;
        // Generate minor potential spike too
        setPotentialEnergy(0.082);
        
        setTimeout(() => {
          setIsPerturbed(false);
        }, 1200);
      }

      // Smooth decay of the pulse
      if (localPulseScale > 1.0) {
        localPulseScale -= 0.01;
      } else {
        localPulseScale = 1.0;
        // Drift potential back to baseline plus minor noise
        setPotentialEnergy(0.035 + Math.sin(internalTime * 2.5) * 0.008);
      }
      setPulseScale(localPulseScale);

      phase += slowFreq * 0.018;

      // 3. Draw ground state envelope curve (Gaussian wave packet representing psi_0)
      ctx.beginPath();
      ctx.strokeStyle = isLight ? 'rgba(28, 22, 19, 0.05)' : 'rgba(236, 232, 226, 0.04)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.2;
      for (let x = 0; x < w; x++) {
        const normalizedX = (x - w / 2) / (w / 3.4);
        const envelope = Math.exp(-normalizedX * normalizedX * 2);
        const yPlus = centerY - envelope * (h * 0.42);
        if (x === 0) ctx.moveTo(x, yPlus); else ctx.lineTo(x, yPlus);
      }
      ctx.stroke();

      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const normalizedX = (x - w / 2) / (w / 3.4);
        const envelope = Math.exp(-normalizedX * normalizedX * 2);
        const yMinus = centerY + envelope * (h * 0.42);
        if (x === 0) ctx.moveTo(x, yMinus); else ctx.lineTo(x, yMinus);
      }
      ctx.stroke();
      ctx.setLineDash([]); // Reset line dash

      // 4. Draw active quantum field wave fluctuations
      ctx.beginPath();
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = isLight ? 1.8 : 2.0;
      
      // Delicate native shadow for high-end aesthetic contrast
      ctx.shadowBlur = isLight ? 0 : 6;
      ctx.shadowColor = activeColor;

      for (let x = 0; x < w; x++) {
        const normalizedX = (x - w / 2) / (w / 3.4);
        const envelope = Math.exp(-normalizedX * normalizedX * 2);
        
        // Harmonics calculation combining frequency multiplier
        const amplitudeMod = Math.sin(normalizedX * 11.0 - phase) * Math.cos(normalizedX * 4.0 + phase * 0.4);
        const offset = envelope * (h * 0.38) * amplitudeMod * localPulseScale;
        
        const y = centerY + offset;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // 5. Spontaneous point events (virtual photons appearing/annihilating)
      if (Math.random() < 0.15) {
        const dotX = Math.random() * (w - 60) + 30;
        const normalizedDotX = (dotX - w / 2) / (w / 3.4);
        const envelope = Math.exp(-normalizedDotX * normalizedDotX * 2);
        const currentAmplitude = Math.sin(normalizedDotX * 11.0 - phase) * Math.cos(normalizedDotX * 4.0 + phase * 0.4);
        const dotY = centerY + envelope * (h * 0.38) * currentAmplitude * localPulseScale;

        ctx.beginPath();
        ctx.arc(dotX, dotY, Math.random() * 2 + 1, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? 'rgba(217, 119, 6, 0.4)' : 'rgba(252, 211, 77, 0.5)';
        ctx.shadowBlur = 4;
        ctx.shadowColor = activeColor;
        ctx.fill();
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [isMounted, theme, accentClass, isPerturbed]);

  // Calculated physical constants
  const groundEnergy = (0.5 * frequency * 1.054).toFixed(3);
  const uncertaintyBound = (0.5 / (frequency * 0.18)).toFixed(3);

  return (
    <div 
      id="quantum-console-card" 
      className={`rounded-2xl border p-5 sm:p-6 transition-all duration-300 w-full flex flex-col ${
        theme === 'light'
          ? 'bg-white border-slate-300/40 shadow-sm'
          : 'bg-[#141211]/85 backdrop-blur-md border-white/[0.05] shadow-2xl shadow-black/50'
      }`}
    >
      {/* Top Header bar */}
      <div className="flex items-center justify-between border-b pb-4 mb-4 border-slate-200/60 dark:border-white/[0.04]">
        <div className="flex items-center space-x-2">
          <Activity className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#504A45]/80 dark:text-[#ECE8E2]/40 font-bold">
            Quantum Harmonic Oscillator (Ground State)
          </span>
        </div>
        
        <span className={`text-[9px] font-mono tracking-wider px-2 py-0.5 rounded ${
          isPerturbed 
            ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 font-semibold' 
            : theme === 'light' ? 'bg-slate-100 text-slate-500' : 'bg-white/[0.02] text-[#ECE8E2]/40'
        }`}>
          {isPerturbed ? 'Fluctuating' : 'Ground State'}
        </span>
      </div>

      {/* Main Screen Viewport */}
      <div className="relative mb-5">
        <div 
          className={`rounded-xl overflow-hidden border relative h-48 sm:h-52 flex flex-col justify-between transition-colors ${
            theme === 'light' 
              ? 'bg-[#FCFAF7] border-slate-300/30' 
              : 'bg-[#0E0D0C]/90 border-white/[0.04]'
          }`}
        >
          {/* Animated Canvas */}
          <canvas 
            ref={canvasRef} 
            width={420} 
            height={210}
            className="absolute inset-0 w-full h-full block pointer-events-none" 
          />

          {/* Canvas Labels */}
          <div className="p-3.5 flex justify-between items-start relative z-10 pointer-events-none select-none">
            <span className={`text-[9px] font-mono tracking-wider uppercase px-1.5 py-0.5 rounded-sm ${
              theme === 'light' ? 'bg-slate-200/40 text-slate-600' : 'bg-white/[0.03] text-[#ECE8E2]/35'
            }`}>
              n = 0
            </span>
            <span className={`text-[9px] font-mono tracking-wider px-1.5 py-0.5 rounded-sm ${
              theme === 'light' ? 'bg-slate-250/30 text-slate-500' : 'bg-white/[0.02] text-[#ECE8E2]/30'
            }`}>
              {pulseScale > 1.0 ? 'Perturbation active' : 'Vacuum Baseline'}
            </span>
          </div>

          <div className="p-3.5 flex justify-between items-end relative z-10 pointer-events-none select-none">
            <span className="text-[10px] font-mono text-slate-400 dark:text-[#ECE8E2]/25 font-semibold">
              E₀ = 1/2 ℏ ω
            </span>
            <span className="text-[10px] font-mono tracking-wider opacity-60 uppercase">
              ψ₀(x) amplitude
            </span>
          </div>
        </div>
      </div>

      {/* Lab Telemetry Specs Grid */}
      <div className="grid grid-cols-2 gap-3.5 border-t pt-4 border-slate-200/60 dark:border-white/[0.04] font-mono text-[11px]">
        
        {/* Row 1 / Col 1: Angular Frequency */}
        <div className="flex flex-col space-y-0.5">
          <span className="text-[10px] text-slate-500 dark:text-[#ECE8E2]/35 uppercase tracking-wider font-semibold">
            Angular Frequency (ω)
          </span>
          <span className={`text-xs font-bold leading-none ${theme === 'light' ? 'text-slate-900' : 'text-[#ECE8E2]'}`}>
            {frequency.toFixed(2)} THz
          </span>
        </div>

        {/* Row 1 / Col 2: Ground state energy */}
        <div className="flex flex-col space-y-0.5">
          <span className="text-[10px] text-slate-500 dark:text-[#ECE8E2]/35 uppercase tracking-wider font-semibold">
            Zero-Point Energy (E₀)
          </span>
          <span className={`text-xs font-bold leading-none ${theme === 'light' ? 'text-slate-900' : 'text-[#ECE8E2]'}`}>
            {groundEnergy} eV
          </span>
        </div>

        {/* Row 2 / Col 1: Uncertainty bounded PM */}
        <div className="flex flex-col space-y-0.5">
          <span className="text-[10px] text-slate-500 dark:text-[#ECE8E2]/35 uppercase tracking-wider font-semibold">
            Uncertainty Bound (Δx)
          </span>
          <span className={`text-xs font-bold leading-none ${theme === 'light' ? 'text-slate-900' : 'text-[#ECE8E2]'}`}>
            {uncertaintyBound} pm
          </span>
        </div>

        {/* Row 2 / Col 2: Measured vacuum potential */}
        <div className="flex flex-col space-y-0.5">
          <span className="text-[10px] text-slate-500 dark:text-[#ECE8E2]/35 uppercase tracking-wider font-semibold">
            Potential Flux (V₀)
          </span>
          <span className={`text-xs font-bold leading-none ${theme === 'light' ? 'text-slate-900' : 'text-[#ECE8E2]'}`}>
            {potentialEnergy.toFixed(4)} μJ
          </span>
        </div>

      </div>

      <div className="mt-4 text-[10px] sm:text-[10.5px] leading-relaxed text-[#504A45]/85 dark:text-[#ECE8E2]/45 font-sans border-t border-dashed pt-3.5 border-slate-200 dark:border-white/[0.04]">
        * The zero-point field represents the physical remainder state of lowest possible energy in quantum electrodynamics.
      </div>
    </div>
  );
}

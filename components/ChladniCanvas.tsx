import React, { useEffect, useRef, useCallback } from 'react';
import { SimulationParams } from '../types';

interface ChladniCanvasProps {
  params: SimulationParams;
  triggerReset: number;
}

const ChladniCanvas: React.FC<ChladniCanvasProps> = ({ params, triggerReset }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();
  
  const paramsRef = useRef<SimulationParams>(params);
  const particlesRef = useRef<Float32Array>(new Float32Array(0));
  
  useEffect(() => {
    paramsRef.current = params;
  }, [params]);

  const initParticles = useCallback((count: number, width: number, height: number) => {
    const arr = new Float32Array(count * 2); 
    for (let i = 0; i < count * 2; i += 2) {
      arr[i] = Math.random() * width;
      arr[i + 1] = Math.random() * height;
    }
    particlesRef.current = arr;
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current || !canvasRef.current) return;
      
      const parent = containerRef.current;
      const canvas = canvasRef.current;
      const size = Math.min(parent.clientWidth, parent.clientHeight); 
      
      const dpr = window.devicePixelRatio || 1;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);
      
      initParticles(paramsRef.current.particleCount, size, size);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [initParticles]);

  useEffect(() => {
    if (!canvasRef.current) return;
    const width = parseFloat(canvasRef.current.style.width);
    const height = parseFloat(canvasRef.current.style.height);
    initParticles(paramsRef.current.particleCount, width, height);
  }, [triggerReset, initParticles]);


  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = parseFloat(canvas.style.width);
    const height = parseFloat(canvas.style.height);
    
    const { n, m, vibrationStrength, damping } = paramsRef.current;
    const particles = particlesRef.current;
    
    // Retro aesthetic: Dark background, no alpha trail accumulation (or very minimal) for stark look
    // OR: Use slight trail for the "phosphor" persistence look.
    ctx.fillStyle = `rgba(0, 0, 0, ${0.1 + (damping * 0.4)})`; 
    ctx.fillRect(0, 0, width, height);
    
    // PARTICLE COLOR: Acid Green/Yellow or White for high contrast
    ctx.fillStyle = '#ebff00'; // Match accent color
    
    const PI = Math.PI;
    const nPI = n * PI;
    const mPI = m * PI;

    for (let i = 0; i < particles.length; i += 2) {
      let x = particles[i];
      let y = particles[i + 1];

      const nx = (x / width) * 2 - 1;
      const ny = (y / height) * 2 - 1;

      const val = Math.cos(nPI * nx) * Math.cos(mPI * ny) - 
                  Math.cos(mPI * nx) * Math.cos(nPI * ny);
      
      const amplitude = Math.abs(val);

      const dx = (Math.random() - 0.5) * amplitude * vibrationStrength;
      const dy = (Math.random() - 0.5) * amplitude * vibrationStrength;

      x += dx;
      y += dy;

      if (x < 0) x = 0;
      if (x > width) x = width;
      if (y < 0) y = 0;
      if (y > height) y = height;

      particles[i] = x;
      particles[i + 1] = y;

      ctx.fillRect(x, y, 1, 1); 
    }

    requestRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <canvas
        ref={canvasRef}
        className="block"
      />
    </div>
  );
};

export default ChladniCanvas;
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Prize } from '../types';
import { audioService } from '../services/audioService';

interface ScratchScreenProps {
  prize: Prize;
  onFinish: () => void;
  onBack: () => void;
}

const ScratchScreen: React.FC<ScratchScreenProps> = ({ prize, onFinish, onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScratched, setIsScratched] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const isDrawing = useRef(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Initialize ResizeObserver to handle canvas sizing reliability
  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        if (entry.contentRect) {
            setDimensions({
                width: Math.floor(entry.contentRect.width),
                height: Math.floor(entry.contentRect.height)
            });
        }
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Draw Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0 || dimensions.height === 0) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = dimensions;
    const dpr = window.devicePixelRatio || 1;
    
    // Reset canvas state
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    
    // Normalize coordinate system to use css pixels.
    ctx.scale(dpr, dpr);

    // Draw Gold Overlay
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#B8860B');
    gradient.addColorStop(0.5, '#FFD700');
    gradient.addColorStop(1, '#B8860B');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Add Pattern/Texture
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    for(let i=0; i<30; i++) {
        ctx.beginPath();
        const r = Math.random() * 40 + 10;
        ctx.arc(Math.random() * width, Math.random() * height, r, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Add Text overlay "CÀO NGAY"
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 4;
    ctx.font = '700 24px "Be Vietnam Pro"';
    ctx.fillStyle = '#8B4513';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CÀO Ở ĐÂY', width / 2, height / 2);
    ctx.shadowBlur = 0; // Reset shadow

  }, [dimensions]);

  const calculateScratchPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    
    try {
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      let transparentPixels = 0;
      const totalPixels = data.length / 4;
      const step = 20;

      for (let i = 0; i < totalPixels; i += step) {
        if (data[i * 4 + 3] < 128) {
          transparentPixels++;
        }
      }

      const percent = (transparentPixels / (totalPixels / step)) * 100;
      setScratchPercent(percent);

      if (percent > 40 && !isScratched) {
        setIsScratched(true);
        audioService.playWinSound();
        setTimeout(() => {
            onFinish();
        }, 1000);
      }
    } catch (e) {
      console.error("Error calculating scratch percent", e);
    }
  }, [isScratched, onFinish]);

  const scratch = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2); // Brush size
    ctx.fill();

    // Play sound throttled
    if (Math.random() > 0.8) audioService.playScratchSound();
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (isScratched) return; 
    isDrawing.current = true;
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing.current) return;
    
    let clientX, clientY;
    if ('touches' in e) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else {
        clientX = (e as React.MouseEvent).clientX;
        clientY = (e as React.MouseEvent).clientY;
    }
    
    scratch(clientX, clientY);
  };

  const handleEnd = () => {
    if (isDrawing.current) {
        isDrawing.current = false;
        calculateScratchPercent();
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full relative z-20 bg-background-pitch/90 backdrop-blur-xl animate-fade-in pt-safe pb-safe">
      {/* Navbar */}
      <div className="z-50 flex items-center p-4 md:p-6 justify-between shrink-0">
        <button 
            onClick={() => { audioService.playClickSound(); onBack(); }} 
            className="flex items-center justify-center size-10 rounded-full bg-white/5 active:bg-white/20 transition-colors"
        >
          <span className="material-symbols-outlined text-white/70">close</span>
        </button>
        <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
           <div className="flex items-end gap-[2px] h-3">
            <div className="w-1 bg-gold rounded-full h-1.5 animate-[sound-wave_0.5s_ease-in-out_infinite]"></div>
            <div className="w-1 bg-gold rounded-full h-3 animate-[sound-wave_0.5s_ease-in-out_infinite_0.2s]"></div>
            <div className="w-1 bg-gold rounded-full h-2 animate-[sound-wave_0.5s_ease-in-out_infinite_0.1s]"></div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-gold font-display">Đang Cào</span>
        </div>
        <div className="size-10"></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 relative w-full overflow-hidden">
        
        {/* Card Container - Responsive Sizing */}
        <div className="relative w-[85%] max-w-[320px] aspect-[3/4.5] bg-primary rounded-[2rem] shadow-[0_0_80px_rgba(236,19,19,0.3)] flex flex-col items-center p-1.5 overflow-hidden ring-1 ring-white/20 animate-fade-in-up">
            
            {/* Inner Border */}
            <div className="w-full h-full rounded-[1.8rem] border border-yellow-500/30 flex flex-col items-center justify-center relative overflow-hidden bg-[#1a0505]">
                
                {/* Background Decoration */}
                <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
                    <span className="material-symbols-outlined text-[200px] text-white">auto_fix_high</span>
                </div>

                {/* The Prize (Hidden under canvas initially) */}
                <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-gold text-5xl md:text-6xl font-black tracking-tighter drop-shadow-2xl font-display">
                        {(prize.amount / 1000)}k
                    </span>
                    <span className="text-yellow-200/60 text-xs font-bold tracking-[0.4em] mt-2 uppercase">May Mắn</span>
                </div>

                {/* The Scratch Area Container */}
                <div 
                    ref={containerRef}
                    className="relative w-[80%] aspect-square z-10 rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-600/40 cursor-pointer"
                    style={{ background: 'transparent' }} 
                >
                     <canvas
                        ref={canvasRef}
                        onMouseDown={handleStart}
                        onTouchStart={handleStart}
                        onMouseMove={handleMove}
                        onTouchMove={handleMove}
                        onMouseUp={handleEnd}
                        onTouchEnd={handleEnd}
                        onMouseLeave={handleEnd}
                        className="touch-none absolute inset-0 w-full h-full z-20"
                    />
                </div>

                {/* Hand Hint Animation */}
                {!isDrawing.current && scratchPercent < 5 && (
                    <div className="absolute bottom-12 right-6 animate-pulse pointer-events-none z-30">
                        <span className="material-symbols-outlined text-white/80 text-4xl">back_hand</span>
                    </div>
                )}
                
                <div className="mt-6 text-center px-4 z-10">
                    <p className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase">Vuốt để cào lớp bạc</p>
                </div>
            </div>
        </div>
      </div>

      {/* Footer / Action */}
      <div className="z-40 px-6 pb-6 w-full max-w-md mx-auto shrink-0">
        <div className="bg-gradient-to-br from-[#1a0505] to-[#2a0a0a] border border-gold/30 rounded-2xl p-4 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl flex items-center gap-4 animate-slide-up">
            <div className="size-10 md:size-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20">
                <span className="material-symbols-outlined text-gold text-2xl md:text-3xl">auto_awesome</span>
            </div>
            <div className="flex flex-col gap-0.5">
                <h3 className="text-gold text-sm md:text-lg font-bold tracking-tight">
                     {isScratched ? 'Đang mở lì xì...' : 'Cào mạnh tay!'}
                </h3>
                <p className="text-gray-400 text-[10px] md:text-xs font-normal leading-tight line-clamp-2">
                    {isScratched ? 'Chúc mừng năm mới!' : 'Vận may đang chờ bạn dưới lớp bạc này.'}
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ScratchScreen;
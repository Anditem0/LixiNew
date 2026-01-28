import React, { useEffect } from 'react';
import { Prize } from '../types';
import { audioService } from '../services/audioService';
import Fireworks from './Fireworks';
import Confetti from './Confetti';

interface ResultScreenProps {
  prize: Prize;
  onReplay: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ prize, onReplay }) => {

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('vi-VN').format(val);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col h-[100dvh] w-full bg-background-dark/90 overflow-hidden animate-fade-in pt-safe pb-safe">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Fireworks Canvas (Background) */}
            <Fireworks />

            {/* Confetti (Foreground) */}
            <Confetti />

            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/10 blur-[100px] animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="relative flex flex-col h-full w-full max-w-md mx-auto z-10 px-6 py-6 md:py-12 justify-between">
            {/* Header */}
            <div className="text-center mt-4 animate-bounce-in shrink-0">
                <div className="mb-2 md:mb-4 inline-block relative">
                    <div className="absolute inset-0 bg-gold blur-lg opacity-40 rounded-full animate-pulse-gold"></div>
                    <span className="material-symbols-outlined text-gold text-6xl md:text-7xl relative drop-shadow-xl animate-bounce-subtle">stars</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-[0.2em] gold-text uppercase mb-2 animate-pulse">CHÚC MỪNG!</h1>
                <div className="h-1 w-20 bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto"></div>
            </div>

            {/* Money Card - Transformed to Glass Style (No solid background) */}
            <div className="flex-1 flex flex-col items-center justify-center perspective-1000 py-4">
                <div className="relative w-full max-w-[320px] aspect-[2/1] bg-gradient-to-br from-red-600/30 to-black/40 backdrop-blur-xl rounded-2xl border-2 border-gold/50 shadow-[0_0_60px_rgba(255,215,0,0.3)] overflow-hidden flex flex-col p-4 md:p-5 group transition-transform duration-700 hover:rotate-y-12 animate-pop-in ring-1 ring-gold/30">
                    
                    {/* Decorative Corner Patterns (Gold instead of white) */}
                    <div className="absolute top-0 left-0 size-8 border-t-2 border-l-2 border-gold opacity-50 rounded-tl-lg"></div>
                    <div className="absolute top-0 right-0 size-8 border-t-2 border-r-2 border-gold opacity-50 rounded-tr-lg"></div>
                    <div className="absolute bottom-0 left-0 size-8 border-b-2 border-l-2 border-gold opacity-50 rounded-bl-lg"></div>
                    <div className="absolute bottom-0 right-0 size-8 border-b-2 border-r-2 border-gold opacity-50 rounded-br-lg"></div>

                    {/* Subtle Gold Dust Pattern instead of white dots */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, #FFD700 1px, transparent 0)', backgroundSize: '12px 12px'}}></div>
                    
                    <div className="flex justify-between items-start mb-1 relative z-10">
                        <div className="flex flex-col">
                            <span className="text-[10px] md:text-xs text-gold/80 font-bold uppercase tracking-tighter">Lì Xì</span>
                            <span className="text-[10px] md:text-xs text-gold/80 font-bold uppercase tracking-tighter leading-none">May Mắn</span>
                        </div>
                        <span className="text-[10px] md:text-xs text-gold/60 font-mono tracking-widest border border-gold/30 px-1 rounded">{prize.code}</span>
                    </div>

                    <div className="flex-1 flex items-center justify-center relative z-10 my-2">
                        <div className="flex flex-col items-center">
                            {/* Main Prize Amount - Gold Text with Glow */}
                            <span className="text-4xl md:text-5xl font-black text-gold tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] animate-[scale-in_0.5s_ease-out] font-display">
                                {formatCurrency(prize.amount)}
                            </span>
                            <span className="text-[9px] md:text-[11px] font-bold text-white/90 tracking-[0.4em] uppercase mt-2 bg-red-800/60 px-2 py-0.5 rounded-full border border-gold/20">
                                {prize.text}
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-between items-end mt-1 relative z-10">
                        <span className="text-[10px] md:text-xs text-gold/70 italic font-calligraphy pr-2">Xuân Bính Ngọ 2026</span>
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center backdrop-blur-sm shadow-[0_0_10px_rgba(255,215,0,0.2)]">
                            <span className="material-symbols-outlined text-gold text-sm md:text-base">qr_code_2</span>
                        </div>
                    </div>

                     {/* Hologram Effect - Gold tint */}
                     <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold/10 to-transparent translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
                </div>
                
                {/* Message under card */}
                <div className="text-center mt-8 px-2 animate-[float_4s_ease-in-out_infinite]">
                    <p className="text-lg md:text-xl font-bold text-white leading-relaxed font-display drop-shadow-md">
                        “{prize.message}”
                    </p>
                </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 shrink-0 pb-2">
                <button 
                    onClick={() => { audioService.playClickSound(); onReplay(); }}
                    className="w-full h-12 md:h-14 bg-gradient-to-b from-[#FFE08A] via-[#D4AF37] to-[#8A6623] rounded-xl font-bold text-red-900 text-base md:text-lg shadow-[0_4px_15px_rgba(212,175,55,0.4)] active:scale-95 transition-transform flex items-center justify-center gap-2 hover:brightness-110 touch-manipulation z-50 relative border border-white/20"
                >
                    <span className="material-symbols-outlined">restart_alt</span>
                    CÀO TIẾP
                </button>
            </div>
        </div>
    </div>
  );
};

export default ResultScreen;
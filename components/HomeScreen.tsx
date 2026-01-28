import React from 'react';
import { WISHES } from '../constants';
import { WishItem } from '../types';
import { audioService } from '../services/audioService';

interface HomeScreenProps {
  onSelect: (item: WishItem) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSelect }) => {
  const handleSelect = (item: WishItem) => {
    audioService.playClickSound();
    onSelect(item);
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full max-w-md mx-auto relative z-10 animate-fade-in pt-safe pb-safe">
      {/* Decorative Header - Compact on mobile */}
      <header className="pt-8 pb-4 px-6 text-center animate-float shrink-0">
        <div className="mb-2 flex justify-center">
          <span className="material-symbols-outlined text-gold text-4xl md:text-5xl drop-shadow-lg">bedroom_baby</span>
        </div>
        {/* Updated title with shimmering effect */}
        <h1 className="text-2xl md:text-3xl font-bold tracking-widest gold-text-shimmer uppercase mb-2 font-display">
          LÌ XÌ TẾT 2026
        </h1>
        <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto mb-2"></div>
        <p className="text-gold/60 text-[10px] md:text-xs tracking-[0.3em] font-medium uppercase font-display">
          Khai Xuân Như Ý
        </p>
      </header>

      {/* Grid of Envelopes - Scrollable area */}
      <main className="flex-1 px-4 overflow-y-auto no-scrollbar pb-8">
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {WISHES.map((wish, index) => (
            <button
              key={wish.id}
              onClick={() => handleSelect(wish)}
              style={{ animationDelay: `${index * 100}ms` }}
              className="relative aspect-[3/4.2] luxury-gradient rounded-xl overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.5)] border border-gold/30 flex flex-col items-center justify-between p-3 md:p-4 lixi-pattern transition-all active:scale-95 hover:shadow-[0_0_15px_rgba(236,19,19,0.6)] animate-fade-in-up group touch-manipulation"
            >
              <div className="w-full flex justify-between items-start opacity-40">
                <span className="material-symbols-outlined text-gold text-xs md:text-sm animate-pulse">flare</span>
                <span className="material-symbols-outlined text-gold text-lg md:text-xl group-hover:rotate-12 transition-transform">bedroom_baby</span>
              </div>
              
              <div className="flex flex-col items-center text-center z-10 w-full">
                {/* Updated icon container with staggered bounce animation */}
                <div 
                    className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-gold/50 flex items-center justify-center mb-2 md:mb-4 bg-black/10 backdrop-blur-sm shadow-inner group-hover:scale-110 transition-transform duration-300 animate-bounce-subtle"
                    style={{ animationDelay: `${index * 0.3}s` }}
                >
                  <span className="material-symbols-outlined text-gold text-2xl md:text-3xl">{wish.icon}</span>
                </div>
                <p className="text-gold font-bold text-sm md:text-lg tracking-widest gold-text uppercase whitespace-pre-line font-display leading-tight">
                  {wish.title}
                </p>
              </div>

              <div className="w-full flex justify-center opacity-30">
                <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-gold to-transparent"></div>
              </div>

              {/* Shine effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </button>
          ))}
        </div>
      </main>

      <footer className="pb-4 text-center shrink-0">
        <p className="text-white/30 text-[9px] tracking-[0.2em] uppercase animate-pulse">Chạm để chọn lì xì</p>
      </footer>
    </div>
  );
};

export default HomeScreen;
import React, { useState, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import ScratchScreen from './components/ScratchScreen';
import ResultScreen from './components/ResultScreen';
import FallingBlossoms from './components/FallingBlossoms';
import { ScreenType, WishItem, Prize } from './types';
import { getRandomPrize } from './constants';
import { audioService } from './services/audioService';

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(ScreenType.HOME);
  const [selectedWish, setSelectedWish] = useState<WishItem | null>(null);
  const [currentPrize, setCurrentPrize] = useState<Prize | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  // Background music element
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const toggleMute = () => {
    const newState = !isMuted;
    setIsMuted(newState);
    audioService.setMute(newState);
  };

  const handleSelectWish = (wish: WishItem) => {
    setSelectedWish(wish);
    setCurrentPrize(getRandomPrize());
    setCurrentScreen(ScreenType.SCRATCH);
  };

  const handleFinishScratch = () => {
    setCurrentScreen(ScreenType.RESULT);
  };

  const handleReplay = () => {
    setSelectedWish(null);
    setCurrentPrize(null);
    setCurrentScreen(ScreenType.HOME);
  };

  return (
    <div className="min-h-screen bg-background-dark font-display text-white overflow-hidden relative selection:bg-gold/30">
      
      {/* Global Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle,#5e0b0b_0%,#1a0808_100%)] opacity-100"></div>
        
        {/* Decorative Background Textures */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

        {/* Tet Lanterns (Lồng đèn) */}
        <div className="absolute top-[-20px] left-[10%] w-24 h-40 origin-top animate-[sway_3s_ease-in-out_infinite_alternate] z-0">
             {/* Dây */}
             <div className="absolute top-0 left-1/2 w-0.5 h-10 bg-gold/50 -translate-x-1/2"></div>
             {/* Lồng đèn */}
             <div className="absolute top-10 w-full h-24 bg-gradient-to-br from-red-600 to-red-900 rounded-[2rem] shadow-[0_0_30px_rgba(255,0,0,0.6)] flex items-center justify-center border border-gold/30">
                <span className="text-gold font-calligraphy text-4xl opacity-80">Phúc</span>
             </div>
             {/* Tua rua */}
             <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 flex flex-col items-center">
                 <div className="w-6 h-2 bg-gold mb-1"></div>
                 <div className="w-1 h-12 bg-red-600 shadow-[0_0_10px_red]"></div>
             </div>
        </div>

        <div className="absolute top-[-10px] right-[10%] w-20 h-32 origin-top animate-[sway_4s_ease-in-out_infinite_alternate-reverse] z-0" style={{animationDelay: '1s'}}>
             <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-gold/50 -translate-x-1/2"></div>
             <div className="absolute top-8 w-full h-20 bg-gradient-to-br from-red-600 to-red-900 rounded-[1.5rem] shadow-[0_0_30px_rgba(255,0,0,0.6)] flex items-center justify-center border border-gold/30">
                <span className="text-gold font-calligraphy text-3xl opacity-80">Lộc</span>
             </div>
             <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 flex flex-col items-center">
                 <div className="w-5 h-2 bg-gold mb-1"></div>
                 <div className="w-1 h-10 bg-red-600 shadow-[0_0_10px_red]"></div>
             </div>
        </div>

        {/* Falling Apricot Blossoms Effect */}
        <FallingBlossoms />
        
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[5%] right-[-10%] opacity-5 rotate-12">
            <span className="material-symbols-outlined text-[300px] text-gold">filter_vintage</span>
            </div>
            <div className="absolute bottom-[-5%] left-[-15%] opacity-5 -rotate-12">
            <span className="material-symbols-outlined text-[400px] text-gold">filter_vintage</span>
            </div>
        </div>
      </div>

      {/* Global Mute Button (Sticky) */}
      <div className="fixed top-safe-top mt-4 right-4 z-[60]">
        <button 
          onClick={toggleMute}
          className={`w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center transition-all active:scale-90 shadow-lg
            ${isMuted 
              ? 'bg-white/10 border-white/20 text-white/50' 
              : 'bg-black/40 border-gold/40 text-gold animate-pulse-gold'
            }`}
        >
          <span className="material-symbols-outlined text-sm">
            {isMuted ? 'volume_off' : 'volume_up'}
          </span>
        </button>
      </div>

      {/* Screen Router */}
      {currentScreen === ScreenType.HOME && (
        <HomeScreen onSelect={handleSelectWish} />
      )}

      {currentScreen === ScreenType.SCRATCH && currentPrize && (
        <ScratchScreen 
          prize={currentPrize} 
          onFinish={handleFinishScratch}
          onBack={() => setCurrentScreen(ScreenType.HOME)}
        />
      )}

      {currentScreen === ScreenType.RESULT && currentPrize && (
        <ResultScreen 
          prize={currentPrize} 
          onReplay={handleReplay} 
        />
      )}
    </div>
  );
}

export default App;

import React, { useState, useEffect, useRef } from 'react';
import { Cloud, CloudRain, Snowflake, Ghost, Download, Play, Info, ArrowDown, Image as ImageIcon } from 'lucide-react';

const CinematicExperience: React.FC = () => {
  const [scrollPos, setScrollPos] = useState(0);
  const [activeSeason, setActiveSeason] = useState<'summer' | 'rain' | 'snow' | 'horror'>('summer');
  const [showGhost, setShowGhost] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollTop = containerRef.current.scrollTop;
    const height = containerRef.current.scrollHeight - containerRef.current.clientHeight;
    const progress = (scrollTop / height) * 100;
    
    setScrollPos(progress);

    if (progress < 25) setActiveSeason('summer');
    else if (progress < 50) setActiveSeason('rain');
    else if (progress < 75) setActiveSeason('snow');
    else setActiveSeason('horror');

    // Ghost Jump Scare at ~90% scroll
    if (progress > 88 && progress < 92) {
      setShowGhost(true);
    } else {
      setShowGhost(false);
    }
  };

  const getThemeColors = () => {
    switch(activeSeason) {
      case 'summer': return 'from-sky-400 via-amber-200 to-orange-300';
      case 'rain': return 'from-slate-800 via-indigo-900 to-slate-900';
      case 'snow': return 'from-blue-50 via-slate-200 to-blue-100';
      case 'horror': return 'from-black via-green-950 to-black';
      default: return 'from-sky-400';
    }
  };

  return (
    <div className="relative h-[700px] w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 group">
      {/* Cinematic Viewport */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="absolute inset-0 overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth hide-scrollbar"
      >
        {/* Scrollable Spacer Sections */}
        <div className="h-screen snap-start" />
        <div className="h-screen snap-start" />
        <div className="h-screen snap-start" />
        <div className="h-[150vh] snap-start" />

        {/* Dynamic World Background */}
        <div className={`fixed inset-0 transition-colors duration-1000 bg-gradient-to-b ${getThemeColors()}`}>
          
          {/* Parallax Layer 1: Sky/Atmosphere */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
            {activeSeason === 'summer' && (
              <div className="absolute top-20 left-1/4 animate-pulse">
                <div className="w-64 h-64 bg-yellow-100 rounded-full blur-[100px]" />
              </div>
            )}
            {activeSeason === 'horror' && (
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-pulse" />
            )}
          </div>

          {/* Parallax Layer 2: Distant Cityscape */}
          <div 
            className="absolute bottom-0 w-full flex justify-center transition-transform duration-500 ease-out"
            style={{ transform: `translateY(${200 - (scrollPos * 2)}px) scale(${1 + scrollPos/200})` }}
          >
            <div className="flex items-end space-x-1 opacity-20 dark:opacity-40">
              {[...Array(20)].map((_, i) => (
                <div 
                  key={i} 
                  className={`bg-slate-900 dark:bg-white w-8 transition-all duration-1000`}
                  style={{ 
                    height: `${200 + Math.sin(i) * 100}px`,
                    opacity: activeSeason === 'horror' ? 0.8 : 0.3
                  }}
                />
              ))}
            </div>
          </div>

          {/* Parallax Layer 3: The Endless Road/Character Path */}
          <div className="absolute bottom-0 w-full h-32 bg-slate-950/20 backdrop-blur-sm border-t border-white/10" />

          {/* Particles & Weather Effects */}
          <div className="absolute inset-0 pointer-events-none">
            {activeSeason === 'rain' && <RainEffect />}
            {activeSeason === 'snow' && <SnowEffect />}
            {activeSeason === 'summer' && <SunRayEffect />}
            {activeSeason === 'horror' && <FogEffect />}
          </div>

          {/* Main Character / Focus Element */}
          <div 
            className="absolute bottom-20 left-1/2 -translate-x-1/2 transition-all duration-700"
            style={{ 
              transform: `translateX(-50%) translateY(${Math.sin(Date.now()/500)*10}px)`,
              filter: activeSeason === 'horror' ? 'grayscale(1) contrast(2)' : 'none'
            }}
          >
            <div className="relative group/char">
              {activeSeason === 'summer' && <div className="w-16 h-24 bg-amber-400 rounded-full shadow-[0_0_30px_rgba(251,191,36,0.6)]" />}
              {activeSeason === 'rain' && <div className="w-16 h-24 bg-indigo-500 rounded-t-full shadow-[0_0_30px_rgba(99,102,241,0.6)]" />}
              {activeSeason === 'snow' && <div className="w-16 h-24 bg-blue-100 rounded-xl shadow-[0_0_30px_rgba(255,255,255,0.6)]" />}
              {activeSeason === 'horror' && <div className="w-16 h-24 bg-red-950 rounded-full animate-bounce" />}
              
              {/* Shadow */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-2 bg-black/30 rounded-full blur-sm" />
            </div>
          </div>

          {/* THE JUMP SCARE */}
          {showGhost && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 animate-in zoom-in duration-75">
              <div className="relative">
                <Ghost className="w-96 h-96 text-white/10 animate-pulse" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl font-black text-red-600 italic uppercase tracking-tighter animate-bounce">
                  LEAVE
                </div>
              </div>
            </div>
          )}
        </div>

        {/* UI Overlays */}
        <div className="fixed top-1/2 right-10 -translate-y-1/2 flex flex-col items-center space-y-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-1 h-32 bg-white/10 rounded-full overflow-hidden relative">
             <div 
               className="absolute top-0 left-0 w-full bg-indigo-500 transition-all duration-300"
               style={{ height: `${scrollPos}%` }}
             />
          </div>
          <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest vertical-text">Scroll Experience</span>
        </div>

        {/* Text Cards that appear on scroll */}
        <div className="relative z-10 p-12 space-y-[80vh]">
          <div className="max-w-md bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
            <h2 className="text-4xl font-black text-white mb-4">Summer Serenity</h2>
            <p className="text-white/70 leading-relaxed">Where the sun never sets and the horizon stretches forever. Feel the warmth of browser-native animations.</p>
          </div>
          <div className="max-w-md ml-auto bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl">
            <h2 className="text-4xl font-black text-white mb-4">Midnight Rain</h2>
            <p className="text-white/70 leading-relaxed">A digital downpour. Every drop is a calculated vector, moving in rhythm with your scroll.</p>
          </div>
          <div className="max-w-md bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
            <h2 className="text-4xl font-black text-indigo-900 dark:text-white mb-4">Winter Hush</h2>
            <p className="text-indigo-900/60 dark:text-white/70 leading-relaxed">Cold, crisp, and clean. Watch the world slow down as the particles drift into focus.</p>
          </div>
          <div className="max-w-lg mx-auto text-center space-y-8">
            <h2 className="text-6xl font-black text-red-600 uppercase tracking-tighter skew-x-12">The Glitch</h2>
            <div className="grid grid-cols-2 gap-4">
               <div className="aspect-video bg-black rounded-2xl border border-red-500/20 overflow-hidden relative group/wall cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 to-transparent opacity-0 group-hover/wall:opacity-100 transition-opacity" />
                  <ImageIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-white/20" />
                  <span className="absolute bottom-4 left-4 text-[10px] font-bold text-white/40 uppercase">Wallpapers Ready</span>
               </div>
               <div className="aspect-video bg-slate-800 rounded-2xl border border-white/5 flex items-center justify-center">
                  <Download className="w-6 h-6 text-white/20" />
               </div>
            </div>
            <button 
              onClick={() => containerRef.current?.scrollTo({top: 0, behavior: 'smooth'})}
              className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
            >
              Restart Journey
            </button>
          </div>
        </div>
      </div>

      {/* Intro Guide */}
      {scrollPos < 5 && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce pointer-events-none">
          <ArrowDown className="text-white mb-2" />
          <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Scroll Down</span>
        </div>
      )}
    </div>
  );
};

// Sub-components for effects
const RainEffect = () => (
  <div className="absolute inset-0 opacity-40">
    {[...Array(50)].map((_, i) => (
      <div 
        key={i} 
        className="absolute bg-white/40 w-px h-8 rounded-full animate-rain"
        style={{ 
          left: `${Math.random() * 100}%`, 
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 2}s`,
          animationDuration: `${0.5 + Math.random() * 0.5}s`
        }}
      />
    ))}
    <style>{`
      @keyframes rain {
        from { transform: translateY(-100px) skewX(-15deg); }
        to { transform: translateY(800px) skewX(-15deg); }
      }
      .animate-rain { animation: rain linear infinite; }
    `}</style>
  </div>
);

const SnowEffect = () => (
  <div className="absolute inset-0">
    {[...Array(40)].map((_, i) => (
      <div 
        key={i} 
        className="absolute bg-white rounded-full blur-[1px] animate-snow"
        style={{ 
          left: `${Math.random() * 100}%`, 
          top: `${Math.random() * 100}%`,
          width: `${2 + Math.random() * 4}px`,
          height: `${2 + Math.random() * 4}px`,
          animationDuration: `${5 + Math.random() * 10}s`,
          animationDelay: `${Math.random() * 5}s`,
          opacity: 0.3 + Math.random() * 0.5
        }}
      />
    ))}
    <style>{`
      @keyframes snow {
        0% { transform: translateY(-10px) translateX(0); }
        50% { transform: translateY(400px) translateX(20px); }
        100% { transform: translateY(800px) translateX(-10px); }
      }
      .animate-snow { animation: snow linear infinite; }
    `}</style>
  </div>
);

const SunRayEffect = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-40 -left-40 w-[800px] h-[800px] bg-gradient-to-tr from-yellow-300/10 to-transparent rounded-full blur-[100px] animate-pulse" />
    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-12" />
  </div>
);

const FogEffect = () => (
  <div className="absolute inset-0 bg-black/20">
    <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-green-950/40 to-transparent blur-3xl animate-pulse" />
    <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
  </div>
);

export default CinematicExperience;

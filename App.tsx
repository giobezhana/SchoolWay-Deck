
import React, { useState, useEffect } from 'react';
import { PITCH_CONTENT } from './constants';
import { Slide } from './components/Slide';
import { Logo } from './components/Logo';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const nextSlide = () => {
    setCurrentSlideIndex(prev => Math.min(prev + 1, PITCH_CONTENT.length - 1));
  };

  const prevSlide = () => {
    setCurrentSlideIndex(prev => Math.max(prev - 1, 0));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F9FB] flex flex-col selection:bg-[#3DA9FC]/30">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-slate-100 px-12 py-5 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-5">
          <Logo className="h-7 w-auto" />
          <div className="w-px h-6 bg-slate-200 mx-1 hidden md:block"></div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] hidden md:block">
            Investment Deck
          </p>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black text-[#3DA9FC] uppercase tracking-widest">Progress</span>
            <div className="flex bg-slate-100 rounded-full px-5 py-2 text-[11px] font-black text-slate-600 tracking-wider">
              {currentSlideIndex + 1} / {PITCH_CONTENT.length}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col p-4 md:p-8 lg:p-12 items-center justify-center overflow-x-hidden">
        {/* Pitch Deck Section */}
        <div className="w-full max-w-[1500px] flex flex-col items-center">
          <div 
            className="group bg-white slide-shadow rounded-[3.5rem] border border-white/50 overflow-hidden relative w-full aspect-[16/9] flex items-stretch select-none transition-all shadow-2xl"
          >
            <Slide 
              data={PITCH_CONTENT[currentSlideIndex]} 
              isActive={true} 
            />
            
            {/* Navigation Zones & Buttons */}
            {/* Left Nav Zone */}
            <div 
              className="absolute inset-y-0 left-0 w-32 flex items-center justify-center z-50 cursor-pointer group/nav"
              onClick={(e) => { if (currentSlideIndex > 0) prevSlide(); }}
            >
              <button 
                disabled={currentSlideIndex === 0}
                className={`w-14 h-14 rounded-full bg-white/70 backdrop-blur-xl border border-white/50 text-[#2E2E2E] shadow-2xl transition-all duration-300 flex items-center justify-center
                  ${currentSlideIndex === 0 ? 'opacity-0 scale-90' : 'opacity-0 group-hover:opacity-100 group-hover/nav:scale-110 group-hover/nav:bg-white'}
                `}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>

            {/* Right Nav Zone */}
            <div 
              className="absolute inset-y-0 right-0 w-32 flex items-center justify-center z-50 cursor-pointer group/nav"
              onClick={(e) => { if (currentSlideIndex < PITCH_CONTENT.length - 1) nextSlide(); }}
            >
              <button 
                disabled={currentSlideIndex === PITCH_CONTENT.length - 1}
                className={`w-14 h-14 rounded-full bg-[#3DA9FC]/80 backdrop-blur-xl border border-white/20 text-white shadow-2xl shadow-blue-500/30 transition-all duration-300 flex items-center justify-center
                  ${currentSlideIndex === PITCH_CONTENT.length - 1 ? 'opacity-0 scale-90' : 'opacity-0 group-hover:opacity-100 group-hover/nav:scale-110 group-hover/nav:bg-[#3DA9FC]'}
                `}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            {/* Progress Bar - Primary Indicator */}
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-slate-50 z-40">
              <div 
                className="h-full bg-[#3DA9FC] transition-all duration-1000 cubic-bezier(0.4, 0, 0.2, 1)"
                style={{ width: `${((currentSlideIndex + 1) / PITCH_CONTENT.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

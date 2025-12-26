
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
    <div className="min-h-screen bg-[#F7F9FB] flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 py-5 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Logo className="h-8 w-auto" />
          <div className="w-px h-6 bg-slate-200 mx-2 hidden md:block"></div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] hidden md:block">
            Investment Deck
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex bg-slate-100 rounded-full px-4 py-1.5 text-[11px] font-bold text-slate-500 tracking-wider">
            {currentSlideIndex + 1} / {PITCH_CONTENT.length}
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col p-4 md:p-12 gap-10 overflow-hidden items-center">
        {/* Pitch Deck Section */}
        <div className="w-full max-w-6xl flex flex-col gap-10">
          <div 
            className="bg-white slide-shadow rounded-[3rem] border border-white/50 overflow-hidden relative min-h-[70vh] flex items-stretch cursor-pointer select-none group"
            onClick={nextSlide}
            title="Click to advance"
          >
            <Slide 
              data={PITCH_CONTENT[currentSlideIndex]} 
              isActive={true} 
            />
            
            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-slate-50">
              <div 
                className="h-full bg-[#3DA9FC] transition-all duration-700 ease-out"
                style={{ width: `${((currentSlideIndex + 1) / PITCH_CONTENT.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between px-6">
            <div className="flex gap-4">
              <button 
                onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                disabled={currentSlideIndex === 0}
                className="p-4 rounded-2xl bg-white border border-slate-100 text-[#2E2E2E] hover:bg-slate-50 disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md active:scale-90"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                disabled={currentSlideIndex === PITCH_CONTENT.length - 1}
                className="p-4 rounded-2xl bg-[#3DA9FC] text-white hover:bg-[#2e96e6] disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-xl shadow-blue-500/20 active:scale-90"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <div className="flex gap-2.5">
              {PITCH_CONTENT.map((_, i) => (
                <button 
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setCurrentSlideIndex(i); }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlideIndex === i ? 'bg-[#3DA9FC] w-10' : 'bg-slate-200 hover:bg-slate-300 w-2'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-400 text-[11px] font-bold tracking-[0.2em] uppercase">
          © 2024 SchoolWay Mobility • Strictly Confidential
        </p>
        <div className="flex gap-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
           <span className="hover:text-[#3DA9FC] cursor-pointer transition-colors">Safety Protocols</span>
           <span className="hover:text-[#3DA9FC] cursor-pointer transition-colors">Unit Economics</span>
           <span className="hover:text-[#3DA9FC] cursor-pointer transition-colors">Privacy</span>
        </div>
      </footer>
    </div>
  );
};

export default App;

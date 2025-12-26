
import React from 'react';
import { SlideData } from '../types';
import { TractionVisual, MarketVisual } from './Visuals';
import { Logo } from './Logo';

interface SlideProps {
  data: SlideData;
  isActive: boolean;
}

export const Slide: React.FC<SlideProps> = ({ data, isActive }) => {
  if (!isActive) return null;

  const isVideo = (url: string) => {
    return url.match(/\.(mp4|webm|ogg)$/i);
  };

  return (
    <div className="w-full h-full flex flex-col p-8 md:p-12 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex-1">
        {data.type === 'title' ? (
          <div className="grid md:grid-cols-2 gap-12 items-center h-full">
            <div className="flex flex-col items-start text-left space-y-8">
              <Logo className="w-56 h-auto mb-2" />
              <div className="space-y-4">
                <h1 className="text-6xl md:text-8xl font-bold text-[#2E2E2E] tracking-tight leading-[1.1]">
                  {data.title}
                </h1>
                <p className="text-xl md:text-2xl text-slate-500 max-w-lg leading-relaxed font-medium">
                  {data.subtitle}
                </p>
              </div>
              <div className="flex gap-4 pt-4">
                <div className="bg-[#3DA9FC]/10 text-[#3DA9FC] px-6 py-3 rounded-2xl text-xs font-bold tracking-widest uppercase border border-[#3DA9FC]/20">
                  Logistics
                </div>
                <div className="bg-[#FDCB6E]/10 text-[#FDCB6E] px-6 py-3 rounded-2xl text-xs font-bold tracking-widest uppercase border border-[#FDCB6E]/20">
                  Safety Tech
                </div>
              </div>
            </div>

            <div className="relative flex justify-center items-center h-full">
              {/* Animated Brand Backgrounds */}
              <div className="absolute w-[400px] h-[400px] bg-[#3DA9FC]/15 rounded-full blur-[100px] -z-10 animate-pulse"></div>
              <div className="absolute w-[300px] h-[300px] bg-[#FDCB6E]/10 rounded-full blur-[80px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 animate-pulse delay-700"></div>
              
              {/* High-Fidelity Mobile Mockup */}
              <div className="relative w-[310px] h-[630px] bg-black rounded-[3.5rem] p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] border-[1px] border-white/20 transform md:rotate-1 hover:rotate-0 transition-all duration-700 group overflow-hidden">
                {/* iPhone Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-30 flex items-center justify-center">
                   <div className="w-10 h-1 bg-white/10 rounded-full"></div>
                </div>
                
                <div className="w-full h-full rounded-[2.8rem] overflow-hidden bg-slate-900 relative">
                  {data.mediaUrl ? (
                    isVideo(data.mediaUrl) ? (
                      <video 
                        key={data.mediaUrl}
                        src={data.mediaUrl}
                        className="w-full h-full object-cover"
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                      />
                    ) : (
                      <img 
                        src={data.mediaUrl}
                        alt="App interface"
                        className="w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-700 space-y-4">
                      <div className="w-12 h-12 rounded-full border-2 border-slate-800 border-t-[#3DA9FC] animate-spin"></div>
                      <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Loading Preview</span>
                    </div>
                  )}
                </div>

                {/* Subtle Reflection Overlay */}
                <div className="absolute inset-0 rounded-[3.5rem] bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-2 bg-[#3DA9FC] rounded-full"></div>
              <h2 className="text-5xl font-bold text-[#2E2E2E] tracking-tight">{data.title}</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-16 flex-1 items-start">
              <div className="space-y-8">
                {data.points?.map((point, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="mt-1.5 w-7 h-7 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:border-[#3DA9FC] group-hover:bg-[#3DA9FC] transition-all duration-300 shadow-sm">
                      <div className="w-2 h-2 bg-[#3DA9FC] rounded-full group-hover:bg-white transition-colors duration-300"></div>
                    </div>
                    <p className="text-2xl text-[#2E2E2E] leading-relaxed font-normal opacity-90 group-hover:opacity-100 transition-opacity">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-[#F7F9FB] rounded-[3rem] p-12 flex items-center justify-center border border-slate-100 min-h-[400px] relative overflow-hidden">
                {data.visualType === 'traction' && <TractionVisual />}
                {data.visualType === 'market' && <MarketVisual />}
                {!data.visualType && data.type === 'team' && (
                  <div className="flex flex-col items-center gap-10">
                    <div className="flex -space-x-8">
                      <img className="w-28 h-28 rounded-[2rem] border-4 border-white shadow-2xl object-cover transform -rotate-6 hover:rotate-0 transition-transform" src="https://picsum.photos/seed/mikheil/300" alt="Mikheil" />
                      <img className="w-28 h-28 rounded-[2rem] border-4 border-white shadow-2xl object-cover transform rotate-6 hover:rotate-0 transition-transform" src="https://picsum.photos/seed/ceo/300" alt="Founder" />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-black text-[#3DA9FC] uppercase tracking-[0.3em] mb-3">Expert Founders</p>
                      <p className="text-[#2E2E2E] text-2xl font-semibold max-w-sm">Built & Scaled Dentos to 80% market share</p>
                    </div>
                  </div>
                )}
                {!data.visualType && data.type === 'content' && (
                   <div className="w-full flex flex-col items-center justify-center">
                      <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-50 z-10 w-full max-w-[320px] transform hover:scale-105 transition-transform duration-500">
                        <div className="flex justify-between items-center mb-8">
                          <div className="w-12 h-12 bg-[#3DA9FC]/10 rounded-2xl flex items-center justify-center text-[#3DA9FC]">
                            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M21 16.5c0 .38-.21.71-.53.88l-7.97 4.41c-.31.17-.69.17-1 0l-7.97-4.41c-.32-.17-.53-.5-.53-.88V7.5c0-.38.21-.71.53-.88l7.97-4.41c.31-.17.69-.17 1 0l7.97 4.41c.32.17.53.5.53.88v9z"/></svg>
                          </div>
                          <div className="h-7 px-4 bg-[#38B000]/10 rounded-full flex items-center justify-center">
                             <span className="text-[10px] font-black text-[#38B000] tracking-widest uppercase">Live Now</span>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="h-3 bg-slate-100 rounded-full w-full"></div>
                          <div className="h-3 bg-slate-100 rounded-full w-11/12"></div>
                          <div className="h-3 bg-slate-100 rounded-full w-4/6"></div>
                          <div className="h-12 bg-[#3DA9FC] rounded-2xl w-full mt-8 flex items-center justify-center">
                             <div className="w-16 h-2 bg-white/30 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#FDCB6E]/15 rounded-full blur-[100px]"></div>
                      <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#3DA9FC]/10 rounded-full blur-[100px]"></div>
                   </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

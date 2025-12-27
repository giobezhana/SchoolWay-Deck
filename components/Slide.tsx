
import React, { useState, useEffect } from 'react';
import { SlideData } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { TractionVisual, MarketVisual } from './Visuals';
import { Logo } from './Logo';

interface SlideProps {
  data: SlideData;
  isActive: boolean;
}

export const Slide: React.FC<SlideProps> = ({ data, isActive }) => {
  const [loadError, setLoadError] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [ctaState, setCtaState] = useState<'idle' | 'loading' | 'success'>('idle');

  // Mouse tracking for parallax effects
  useEffect(() => {
    if (!isActive || data.visualType !== 'contact') return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isActive, data.visualType]);

  const handleCtaClick = () => {
    if (ctaState !== 'idle') return;
    setCtaState('loading');
    setTimeout(() => {
      setCtaState('success');
    }, 1500);
  };

  // Reset error state when the media URL changes
  useEffect(() => {
    setLoadError(false);
  }, [data.mediaUrl]);

  if (!isActive) return null;

  const isVideo = (url: string) => {
    return url && url.match(/\.(mp4|webm|ogg)$/i);
  };

  const renderVisual = () => {
    if (data.visualType === 'traction') return <TractionVisual />;
    if (data.visualType === 'market') return <MarketVisual />;


    // Comparison visual (Old Way vs SchoolWay) - DRAMATIC OVERHAUL
    if (data.visualType === 'comparison' && data.points && data.points.length === 2) {
      // Parse benefits from subtitle (pipe-delimited: title|description|title|description...)
      const benefits = data.subtitle ? data.subtitle.split('|').reduce((acc: { title: string, description: string }[], item, idx, arr) => {
        if (idx % 2 === 0 && arr[idx + 1]) {
          acc.push({ title: item, description: arr[idx + 1] });
        }
        return acc;
      }, []) : [];

      // Parse comparison cards (pipe-delimited: label|mainText|metric)
      const parseCard = (point: string) => {
        const parts = point.split('|');
        return { label: parts[0], mainText: parts[1] || '', metric: parts[2] || '' };
      };

      const oldWay = parseCard(data.points[0]);
      const newWay = parseCard(data.points[1]);

      return (
        <div className="flex flex-col gap-6 w-full">
          {/* Benefits Row - Horizontal Layout */}
          <div className="flex justify-center gap-8 lg:gap-12 mb-2">
            {benefits.map((benefit, idx) => {
              let iconPath;
              let bgColor = 'bg-[#3DA9FC]/10';
              if (benefit.title.includes('Hardware')) {
                iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />;
                bgColor = 'bg-blue-500/10';
              } else if (benefit.title.includes('Speed')) {
                iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />;
                bgColor = 'bg-amber-500/10';
              } else {
                iconPath = <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />;
                bgColor = 'bg-green-500/10';
              }

              return (
                <div key={idx} className="flex items-center gap-4 px-6 py-5 bg-white/60 backdrop-blur-sm rounded-2xl border border-slate-200/50 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className={`w-14 h-14 rounded-xl ${bgColor} flex items-center justify-center flex-shrink-0`}>
                    <svg className="w-7 h-7 text-[#3DA9FC]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      {iconPath}
                    </svg>
                  </div>
                  <div className="text-left">
                    <h4 className="text-xl lg:text-2xl font-bold text-[#2E2E2E]">{benefit.title}</h4>
                    <p className="text-lg text-slate-500 leading-snug">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Comparison Section with VS */}
          <div className="relative flex items-stretch gap-8 lg:gap-12">
            {/* Old Way Card */}
            <div className="flex-1 flex flex-col items-center justify-center py-8 px-14 lg:py-10 lg:px-20 bg-gradient-to-br from-slate-100 to-slate-50 rounded-[2rem] border-2 border-slate-200 relative overflow-hidden group transition-all duration-500">
              {/* X watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                <svg className="w-48 h-48 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                </svg>
              </div>

              <div className="absolute top-4 left-4 px-3 py-1 bg-red-500/10 rounded-full border border-red-200">
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider">Old Way</span>
              </div>

              <div className="w-20 h-20 lg:w-24 lg:h-24 mb-6 rounded-2xl bg-slate-200/80 flex items-center justify-center">
                <svg className="w-10 h-10 lg:w-12 lg:h-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>

              <p className="text-3xl lg:text-4xl text-slate-600 font-bold text-center mb-4">{oldWay.mainText}</p>

              {oldWay.metric && (
                <div className="flex items-center gap-3 px-6 py-3 bg-red-50 rounded-xl border border-red-100">
                  <svg className="w-7 h-7 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xl lg:text-2xl text-red-600 font-semibold">{oldWay.metric}</p>
                </div>
              )}
            </div>

            {/* VS Indicator */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-white shadow-xl border-4 border-slate-100 flex items-center justify-center">
                <span className="text-lg lg:text-xl font-black text-slate-600">VS</span>
              </div>
            </div>

            {/* SchoolWay Card */}
            <div className="flex-1 flex flex-col items-center justify-center py-8 px-14 lg:py-10 lg:px-20 bg-gradient-to-br from-[#3DA9FC]/20 via-[#3DA9FC]/10 to-[#38B000]/20 rounded-[2rem] border-2 border-[#3DA9FC]/50 relative overflow-hidden shadow-lg group transition-all duration-500 hover:shadow-xl hover:scale-[1.01]">
              {/* Checkmark watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.05]">
                <svg className="w-48 h-48 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </div>

              {/* Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#38B000]/20 rounded-full blur-3xl pointer-events-none"></div>

              <div className="absolute top-4 right-4 px-3 py-1 bg-[#38B000]/20 rounded-full border border-[#38B000]/30">
                <span className="text-[10px] font-bold text-[#38B000] uppercase tracking-wider">SchoolWay</span>
              </div>

              <div className="w-20 h-20 lg:w-24 lg:h-24 mb-6 rounded-2xl bg-gradient-to-br from-[#3DA9FC] to-[#38B000] flex items-center justify-center shadow-lg relative z-10">
                <svg className="w-10 h-10 lg:w-12 lg:h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>

              <p className="text-3xl lg:text-4xl text-[#1a1a1a] font-bold text-center mb-4 relative z-10">{newWay.mainText}</p>

              {newWay.metric && (
                <div className="flex items-center gap-3 px-6 py-3 bg-[#38B000]/15 rounded-xl border border-[#38B000]/25 relative z-10">
                  <svg className="w-7 h-7 text-[#38B000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <p className="text-xl lg:text-2xl text-[#38B000] font-bold">{newWay.metric}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // Team visual
    if (data.type === 'team' && data.visualType !== 'contact') {
      return (
        <div className="flex flex-col items-center gap-8">
          {/* Team Photos */}
          <div className="flex gap-8 lg:gap-12">
            {/* Mikheil */}
            <div className="flex flex-col items-center gap-3">
              <img
                className="w-32 h-32 lg:w-40 lg:h-40 rounded-[2rem] border-4 border-white shadow-2xl object-cover hover:scale-105 transition-transform duration-500"
                src="/mikheil.png"
                alt="Mikheil - CTO"
              />
              <div className="text-center">
                <p className="text-lg lg:text-xl font-bold text-[#2E2E2E]">Mikheil</p>
                <p className="text-sm text-[#3DA9FC] font-semibold">CTO</p>
              </div>
            </div>
            {/* Giorgi */}
            <div className="flex flex-col items-center gap-3">
              <img
                className="w-32 h-32 lg:w-40 lg:h-40 rounded-[2rem] border-4 border-white shadow-2xl object-cover hover:scale-105 transition-transform duration-500"
                src="/giorgi.png"
                alt="Giorgi - CEO"
              />
              <div className="text-center">
                <p className="text-lg lg:text-xl font-bold text-[#2E2E2E]">Giorgi</p>
                <p className="text-sm text-[#3DA9FC] font-semibold">CEO</p>
              </div>
            </div>
          </div>
          {/* Tagline */}
          <div className="text-center max-w-lg">
            <p className="text-[10px] font-black text-[#3DA9FC] uppercase tracking-[0.4em] mb-3">Second-Time Founders</p>
            <p className="text-[#2E2E2E] text-xl lg:text-2xl font-bold leading-tight">Childhood friends. 5+ years working together. We know how to build dominant businesses.</p>
          </div>
        </div>
      );
    }

    // Contact / Final Slide Visual
    if (data.visualType === 'contact') {
      const founders = data.points?.map(p => {
        const [name, title, img, linkedin, qr] = p.split('|');
        return { name, title, img, linkedin, qr };
      }) || [];

      return (
        <div className="w-full h-full flex flex-col gap-6 lg:gap-8 relative overflow-hidden">
          {/* Animated Background Blobs for Slide 9 - with Mouse Parallax */}
          <div className="absolute inset-0 -z-10 overflow-visible pointer-events-none">
            <motion.div
              animate={{
                x: [0 + mousePos.x, 50 + mousePos.x, 0 + mousePos.x],
                y: [0 + mousePos.y, 30 + mousePos.y, 0 + mousePos.y],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-[-30%] left-[-15%] w-[700px] h-[700px] bg-blue-400/10 rounded-full blur-[120px]"
            />
            <motion.div
              animate={{
                x: [0 - mousePos.x * 1.5, -40 - mousePos.x * 1.5, 0 - mousePos.x * 1.5],
                y: [0 - mousePos.y * 1.5, 50 - mousePos.y * 1.5, 0 - mousePos.y * 1.5],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-[-30%] right-[-10%] w-[800px] h-[800px] bg-emerald-400/10 rounded-full blur-[140px]"
            />
          </div>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left Column (60%) - Investor Waitlist Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="md:col-span-7 bg-white/40 backdrop-blur-3xl p-8 lg:p-12 rounded-[3rem] border border-white/70 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(255,255,255,0.4)] flex flex-col items-center text-center gap-8 relative overflow-hidden group shadow-sky-900/5 h-full justify-center"
            >
              {/* Subtle Inner Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

              <div className="space-y-4 relative z-10">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  className="w-16 h-16 bg-gradient-to-br from-[#3DA9FC]/15 to-emerald-500/10 rounded-2xl flex items-center justify-center text-[#3DA9FC] mx-auto mb-4 shadow-sm border border-white/50"
                >
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </motion.div>
                <h3 className="text-3xl lg:text-4xl font-extrabold text-[#111] tracking-tight leading-tight">Join the Investor Waitlist</h3>
                <p className="text-slate-600/90 text-lg font-medium leading-relaxed max-w-[320px] mx-auto">Early access to our data room and Q1 exclusive updates.</p>
              </div>

              <div className="w-full relative group/btn">
                <motion.button
                  whileHover={ctaState === 'idle' ? { scale: 1.02 } : {}}
                  whileTap={ctaState === 'idle' ? { scale: 0.98 } : {}}
                  disabled={ctaState !== 'idle'}
                  className={`w-full py-5 px-8 rounded-2xl shadow-xl flex items-center justify-center gap-3 relative z-10 overflow-hidden transition-all duration-500 ${ctaState === 'success'
                      ? 'bg-emerald-500 shadow-emerald-500/30'
                      : 'bg-gradient-to-r from-[#3DA9FC] to-[#007CED] shadow-blue-500/30'
                    } text-white text-xl font-extrabold disabled:opacity-90`}
                  onClick={handleCtaClick}
                >
                  <AnimatePresence mode="wait">
                    {ctaState === 'idle' && (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-3"
                      >
                        <span className="relative z-20">Get Q1 Progress Report</span>
                        <svg className="w-6 h-6 group-hover/btn:translate-x-1.5 transition-transform duration-300 relative z-20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </motion.div>
                    )}
                    {ctaState === 'loading' && (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.2 }}
                        className="flex items-center gap-3"
                      >
                        <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Requesting Data...</span>
                      </motion.div>
                    )}
                    {ctaState === 'success' && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-3"
                      >
                        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Report Sent Successfully!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Shimmer Effect - Only show in idle */}
                  {ctaState === 'idle' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[100%] group-hover/btn:translate-x-[100%] transition-transform duration-[1.2s] ease-in-out z-10" />
                  )}
                </motion.button>

                {/* Celebration Confetti (Simplified) */}
                {ctaState === 'success' && (
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                        animate={{
                          opacity: [1, 1, 0],
                          scale: [0, 1.2, 0.5],
                          x: (Math.random() - 0.5) * 300,
                          y: -Math.random() * 200 - 50,
                          rotate: Math.random() * 360
                        }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute left-1/2 top-1/2 w-3 h-3 rounded-sm"
                        style={{
                          backgroundColor: i % 2 === 0 ? '#3DA9FC' : '#38B000',
                          marginLeft: '-6px',
                          marginTop: '-6px'
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right Column (40%) - Founder Profiles */}
            <div className="md:col-span-5 flex flex-col gap-4 h-full justify-center">
              {founders.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + (i * 0.15) }}
                  onClick={() => f.linkedin && window.open(f.linkedin, '_blank')}
                  className="flex items-center justify-between p-5 bg-white/25 backdrop-blur-2xl rounded-[2rem] border border-white/60 shadow-sm hover:shadow-2xl hover:bg-white/70 hover:-translate-y-0.5 transition-all cursor-pointer group active:scale-[0.98] relative overflow-hidden"
                >
                  {/* Subtle Border Glow on Hover */}
                  <div className="absolute inset-0 border-2 border-[#3DA9FC]/0 group-hover:border-[#3DA9FC]/10 rounded-[2rem] transition-colors duration-500 pointer-events-none" />

                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <img src={f.img} alt={f.name} className="w-16 h-16 rounded-full border-2 border-white shadow-lg object-cover ring-4 ring-blue-500/5 group-hover:ring-blue-500/20 transition-all duration-700" />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764c.966 0 1.75.79 1.75 1.764s-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                      </div>
                    </div>
                    <div className="text-left">
                      <h4 className="text-2xl font-extrabold text-[#111] leading-tight group-hover:text-[#3DA9FC] transition-colors">{f.name}</h4>
                      <p className="text-[13px] text-slate-500 font-bold leading-normal max-w-[180px] mt-1 opacity-80">{f.title}</p>
                    </div>
                  </div>

                  {/* Individual QR Code */}
                  <div className="flex flex-col items-center gap-2 pl-6 border-l border-slate-300/30">
                    <div className="w-16 h-16 bg-white p-1 rounded-xl shadow-lg border border-slate-100 flex items-center justify-center group-hover:border-blue-500/30 transition-all overflow-hidden bg-gradient-to-br from-white to-slate-50 relative group/qr scale-110">
                      {f.qr ? (
                        <img src={f.qr} alt="LinkedIn QR" className="w-full h-full object-contain relative z-10" />
                      ) : (
                        <div className="w-full h-full bg-slate-100/50 rounded animate-pulse" />
                      )}
                    </div>
                    <p className="text-[9px] font-black text-slate-800 tracking-tighter opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">REVIEW DATA</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Professional Footer with Status Indicators */}
          {/* Professional Footer with Status Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-auto pt-4 border-t border-slate-200/50 grid grid-cols-3 items-center"
          >
            <div className="flex gap-4">
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 1.2 }} className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            </div>

            <p className="text-[10px] text-slate-400 font-black tracking-[0.4em] uppercase text-center whitespce-nowrap">
              Based in Tbilisi | Operating Globally
            </p>

            <p className="text-[9px] text-slate-300 font-bold uppercase tracking-widest text-right opacity-60">
              STRICTLY CONFIDENTIAL • © 2026 SCHOOLWAY
            </p>
          </motion.div>
        </div>
      );
    }

    // Direct Media Display (Phone Mockup)
    if (data.mediaUrl) {
      // For the title slide, show the GIF directly without the phone mockup
      if (data.type === 'title') {
        return (
          <div className="relative w-full h-full flex items-center justify-center p-0 lg:p-2">
            <img
              src={data.mediaUrl}
              alt="Product Demo"
              className="w-full h-full object-contain rounded-[2.5rem] shadow-2xl"
            />
          </div>
        );
      }

      return (
        <div className="relative w-full h-full flex items-center justify-center p-4">
          {/* Phone Frame */}
          <div className="relative h-full max-h-[95%] aspect-[9/19] bg-black rounded-[2.5rem] p-3 shadow-[0_50px_100px_-20px_rgba(50,50,93,0.25),0_30px_60px_-30px_rgba(0,0,0,0.3)] border-4 border-[#333] ring-1 ring-white/20 transition-all duration-700 select-none">

            {/* Screen Container */}
            <div className="relative w-full h-full bg-white rounded-[2rem] overflow-hidden">

              {/* Dynamic Island / Notch Area */}
              <div className="absolute top-0 left-0 w-full h-12 z-20 flex justify-center pt-2">
                <div className="w-[35%] h-7 bg-black rounded-full flex items-center justify-end px-2 gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500/50 animate-pulse"></div>
                </div>
              </div>

              {/* Status Bar Mockup */}
              <div className="absolute top-0 left-0 w-full h-10 z-10 flex justify-between items-center px-5 pt-1">
                <div className="text-[10px] font-bold text-slate-900">9:41</div>
                <div className="flex gap-1.5">
                  <div className="w-4 h-2.5 bg-slate-900 rounded-[2px]"></div>
                </div>
              </div>

              {!loadError ? (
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
                    alt="Product Demo"
                    className="w-full h-full object-cover"
                    loading="eager"
                    onError={(e) => {
                      console.warn("Image load failed:", data.mediaUrl);
                      setLoadError(true);
                    }}
                  />
                )
              ) : (
                <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center p-8 text-center gap-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-300">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Preview Unavailable</p>
                    <p className="text-[9px] text-slate-400 leading-relaxed font-medium">
                      {data.mediaUrl} could not be loaded.
                    </p>
                  </div>
                </div>
              )}

              {/* Gloss Overlay */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-black/5 z-30"></div>
            </div>
          </div>

          {/* Background Ambient Glow */}
          <div className="absolute -z-10 w-full h-full opacity-60">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#3DA9FC]/20 rounded-full blur-[80px]"></div>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full h-full flex flex-col items-center justify-center">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] border border-slate-50 z-10 w-full max-w-[300px] transform hover:scale-105 transition-all duration-700">
          <div className="flex justify-between items-center mb-8">
            <div className="w-12 h-12 bg-[#3DA9FC]/10 rounded-[1.2rem] flex items-center justify-center text-[#3DA9FC]">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M21 16.5c0 .38-.21.71-.53.88l-7.97 4.41c-.31.17-.69.17-1 0l-7.97-4.41c-.32-.17-.53-.5-.53-.88V7.5c0-.38.21-.71.53-.88l7.97-4.41c.31-.17.69-.17 1 0l7.97 4.41c.32.17.53.5.53.88v9z" /></svg>
            </div>
            <div className="h-7 px-4 bg-[#38B000]/10 rounded-full flex items-center justify-center border border-[#38B000]/10">
              <span className="text-[9px] font-black text-[#38B000] tracking-[0.15em] uppercase">Live Pilot</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="h-2.5 bg-slate-100 rounded-full w-full"></div>
            <div className="h-2.5 bg-slate-100 rounded-full w-11/12"></div>
            <div className="h-2.5 bg-slate-100 rounded-full w-4/6"></div>
            <div className="h-10 bg-[#3DA9FC] rounded-[1rem] w-full mt-8 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <div className="w-16 h-1 bg-white/30 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col pt-12 pb-16 px-16 lg:pt-16 lg:pb-20 lg:px-40 animate-in fade-in zoom-in-95 duration-700 overflow-hidden relative">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#3DA9FC]/5 to-transparent rounded-full blur-[100px] -z-10 pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-gradient-to-tr from-[#38B000]/5 to-transparent rounded-full blur-[120px] -z-10 pointer-events-none mix-blend-multiply" />

      <div className="h-full flex flex-col relative z-10">
        {/* Header Section inside slide */}
        <div className="flex flex-col items-center gap-6 mb-8 lg:mb-12">
          {data.type !== 'title' && (
            <>
              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`font-extrabold text-[#111] tracking-tight text-center ${data.visualType === 'contact' ? 'text-5xl lg:text-7xl leading-[1.1]' : 'text-4xl lg:text-6xl'}`}
              >
                {data.title.includes('|') ? (
                  data.title.split('|').map((line, i) => (
                    <span key={i} className={`block ${i === 1 && data.visualType === 'contact' ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#3DA9FC] to-emerald-500 opacity-90' : ''}`}>
                      {line}
                    </span>
                  ))
                ) : data.title}
              </motion.h2>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: data.visualType === 'contact' ? 120 : 96 }}
                transition={{ duration: 1, delay: 0.4, ease: "circOut" }}
                className={`h-2 bg-gradient-to-r from-blue-500 via-[#3DA9FC] to-emerald-500 rounded-full ${data.visualType === 'contact' ? 'mt-4 shadow-lg shadow-blue-500/20' : ''}`}
              />
            </>
          )}
        </div>

        {/* Main Content Grid */}
        <div className={`${(data.mediaUrl || (data.visualType && data.visualType !== 'comparison' && data.visualType !== 'contact') || data.type === 'team') ? 'grid md:grid-cols-2 gap-12 lg:gap-24' : 'max-w-5xl mx-auto w-full'} flex-1 items-center min-h-0`}>
          <div className="space-y-8 lg:space-y-12">
            {/* Title slide variant */}
            {data.type === 'title' && data.subtitle && (
              <div className="space-y-8 lg:space-y-10 relative">
                {/* Ambient Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-[#3DA9FC]/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

                <Logo className="h-36 lg:h-48 w-auto mb-6 relative z-10" />
                <p className="text-3xl lg:text-5xl text-[#2E2E2E] leading-tight font-semibold tracking-tight relative z-10">
                  <span className="text-[#3DA9FC]">Mobility platform</span> for school transport fleets. <span className="text-[#3DA9FC]">Automated tracking</span> and safety updates.
                </p>
              </div>
            )}

            {/* Subtitle for Content Slides */}
            {data.type === 'content' && data.subtitle && data.visualType !== 'comparison' && (
              <p className="text-xl text-slate-500 mb-8 font-medium leading-relaxed max-w-3xl text-center mx-auto">
                {data.subtitle}
              </p>
            )}

            {/* Inline Comparison Visual (full-width) */}
            {data.visualType === 'comparison' && renderVisual()}

            {/* Inline Contact Visual (full-width) */}
            {data.visualType === 'contact' && renderVisual()}

            {/* List variant - Premium Cards Pattern */}
            {data.visualType !== 'comparison' && data.visualType !== 'contact' && (
              <div className="flex flex-col gap-6">
                {data.points?.map((point, idx) => {
                  const [title, description] = point.includes(': ') ? point.split(': ') : [null, point];

                  // Icon selection based on content keywords
                  let iconPath = (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  ); // Default Check

                  if (title?.includes('Velocity')) {
                    // Rocket/Speed
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    );
                  } else if (title?.includes('Pipeline')) {
                    // Calendar/Queue
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    );
                  } else if (title?.includes('Engagement')) {
                    // Heart/Users
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    );
                  } else if (title?.includes('Status')) {
                    // Rocket/Launch
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                    );
                  } else if (title?.includes('Timeline')) {
                    // Calendar
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    );
                  } else if (title?.includes('Target')) {
                    // Bullseye/Target
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                    );
                  } else if (title?.includes('Revenue')) {
                    // Dollar/Trend Down
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    );
                  } else if (title?.includes('Operational')) {
                    // Phone/Chaos
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    );
                  } else if (title?.includes('Scale')) {
                    // Layers/Scale
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    );
                  } else if (title?.includes('Passenger')) {
                    // User Group/Passenger
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    );
                  } else if (title?.includes('Notifications')) {
                    // Bell
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    );
                  } else if (title?.includes('Result')) {
                    // Trophy/Star
                    iconPath = (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    );
                  }


                  return (
                    <div
                      key={idx}
                      className="flex gap-6 lg:gap-8 bg-white/80 backdrop-blur-sm p-6 lg:p-8 rounded-[2rem] border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_-12px_rgba(61,169,252,0.2)] hover:border-[#3DA9FC]/40 hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden stagger-item"
                    >
                      {/* Hover Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#3DA9FC]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                      {/* Icon Container */}
                      <div className="flex-shrink-0 relative z-10">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F0F7FF] to-[#E0F0FF] border border-[#3DA9FC]/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-sm">
                          <svg className="w-7 h-7 text-[#3DA9FC] drop-shadow-sm transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            {iconPath}
                          </svg>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex flex-col gap-2 pt-1.5 relative z-10">
                        {title && (
                          <h3 className="text-2xl font-bold text-[#1a1a1a] tracking-tight group-hover:text-[#0066CC] transition-colors duration-300">
                            {title}
                          </h3>
                        )}
                        <p className={`text-lg text-slate-600/90 leading-relaxed font-medium ${!title ? 'text-2xl text-[#2E2E2E]' : ''}`}>
                          {description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Visual Container - Only render if there is something to show (not comparison) */}
          {(data.mediaUrl || (data.visualType && data.visualType !== 'comparison') || data.type === 'team') && (
            <div className={`flex items-center justify-center h-full relative overflow-hidden ${data.type === 'title'
              ? 'z-20'
              : 'bg-[#F7F9FB] rounded-[3.5rem] p-4 lg:p-8 border border-slate-100 shadow-inner'
              }`}>
              {renderVisual()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

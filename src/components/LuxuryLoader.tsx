import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LuxuryLoaderProps {
  onComplete: () => void;
}

export const LuxuryLoader: React.FC<LuxuryLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingFinished, setLoadingFinished] = useState(false);

  useEffect(() => {
    // 1. Elegant counter progression representing assets fetching
    const duration = 1800; // 1.8 seconds loading experience
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setLoadingFinished(true);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // Exit callback timed post animation
  useEffect(() => {
    if (loadingFinished) {
      const exitTimer = setTimeout(() => {
        onComplete();
      }, 950); // Give plenty of time for exit transitions to run smoothly
      return () => clearTimeout(exitTimer);
    }
  }, [loadingFinished, onComplete]);

  // Letters of our signature fashion house
  const letters = ['V', 'E', 'L', 'O', 'R', 'A'];

  return (
    <AnimatePresence>
      {!loadingFinished && (
        <motion.div
          id="luxury-loader-overlay"
          className="fixed inset-0 bg-[#09090b] z-[100000] flex flex-col items-center justify-center font-sans overflow-hidden select-none"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: '-100%',
            transition: { 
              duration: 0.85, 
              ease: [0.76, 0, 0.24, 1] // Custom designer expo curve 
            }
          }}
        >
          {/* Subtle luxurious glowing lights */}
          <div className="absolute top-[20%] left-[30%] w-[35vw] h-[35vw] bg-[#C9A96E]/5 rounded-full filter blur-[120px] animate-pulse" />
          <div className="absolute bottom-[20%] right-[30%] w-[40vw] h-[40vw] bg-white/[0.02] rounded-full filter blur-[140px]" />

          {/* Core branding layout wrapper */}
          <div className="relative text-center flex flex-col items-center gap-7">
            {/* 1. Geometric floating monogram emblem */}
            <motion.div
              id="loader-emblem"
              initial={{ scale: 0.8, opacity: 0, rotate: 15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="w-12 h-12 bg-white text-black flex items-center justify-center font-serif text-xl font-bold tracking-tighter relative overflow-hidden mb-2"
              style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }}
            >
              <span>V</span>
              <div className="absolute top-0 right-0 w-[2px] h-full bg-[#C9A96E] rotate-45 transform origin-top-right" />
            </motion.div>

            {/* 2. Typographic Letter-by-letter stagger reveal */}
            <div className="flex gap-3 px-4">
              {letters.map((letter, idx) => (
                <motion.span
                  key={idx}
                  className="text-4xl sm:text-5.5xl md:text-6xl font-light text-white tracking-widest"
                  style={{ 
                    fontFamily: 'Georgia, ui-serif, serif',
                    letterSpacing: '0.2em'
                  }}
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    delay: idx * 0.12, 
                    duration: 0.75, 
                    ease: [0.215, 0.61, 0.355, 1] 
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* 3. Luxury baseline tag text reveal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="font-mono text-[9px] sm:text-[10px] tracking-[0.45em] text-[#C9A96E] uppercase font-bold mt-1"
            >
              SARTORIAL COUTURE &bull; NEW DELHI
            </motion.div>
          </div>

          {/* 4. Elegant circular progressive bar tracer */}
          <div className="absolute bottom-16 w-48 sm:w-64 flex flex-col gap-2.5 items-center">
            <div className="text-[10px] font-mono tracking-[0.3em] text-zinc-500 flex justify-between w-full font-bold">
              <span>LOADING LOOKBOOK</span>
              <span>{Math.round(progress)}%</span>
            </div>
            {/* Visual thin coordinate trace */}
            <div className="h-[1.5px] w-full bg-zinc-900 overflow-hidden relative">
              <motion.div
                className="h-full bg-[#C9A96E]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Editorial credit footer */}
          <div className="absolute bottom-6 font-mono text-[8px] tracking-widest text-[#C9A96E]/55 opacity-60 uppercase">
            VELORA CAMPAIGN COLLECTIVE &bull; ALL RIGHTS RESERVED
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

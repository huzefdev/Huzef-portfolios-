import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import VideoPod from './VideoPod';
import { ChevronLeft, ChevronRight, Cpu, Activity, Shield } from 'lucide-react';

const videos = [
  {
    id: "1HFjXf1XQ2Uc41qqK-5KX5UPoIU8YRS3B",
    title: "Cinematic Edit",
    type: "cinematic" as const,
    aspectRatio: "aspect-[21/9]"
  },
  {
    id: "10MZ7we7fh99EiqwX7fM9ONuhnzwOprOq",
    title: "High-Energy Challenge",
    type: "high-energy" as const,
    aspectRatio: "aspect-video"
  },
  {
    id: "1PhI5SVxRabtcUG9yN7m9puEpKby4EpY9",
    title: "Gaming / VFX",
    type: "gaming" as const,
    aspectRatio: "aspect-video"
  },
  {
    id: "1pa1TkcAmYARz4p7zpjARBHlhrY9Qsmk1",
    title: "Viral Shorts",
    type: "viral" as const,
    aspectRatio: "aspect-[9/16]"
  }
];

export default function VideoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const next = () => setActiveIndex((prev) => (prev + 1) % videos.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);

  return (
    <div className="relative w-full py-20 overflow-hidden">
      {/* Sci-Fi Background HUD - Simplified for performance */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square border border-crimson/5 rounded-full"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] aspect-square border border-white/5 rounded-full border-dashed"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Carousel Container */}
        <div className="relative flex items-center justify-center min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeIndex}
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full max-w-4xl relative z-10"
            >
              {/* Active Video HUD Frame */}
              <div className="absolute -inset-10 pointer-events-none z-20">
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-crimson shadow-[0_0_15px_rgba(255,0,0,0.5)]" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-crimson shadow-[0_0_15px_rgba(255,0,0,0.5)]" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-crimson shadow-[0_0_15px_rgba(255,0,0,0.5)]" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-crimson shadow-[0_0_15px_rgba(255,0,0,0.5)]" />
                
                {/* HUD Readouts */}
                <div className="absolute -top-16 left-0 flex items-center gap-4 text-crimson/60 font-mono text-[10px] uppercase tracking-[0.3em]">
                  <Cpu size={14} className="animate-pulse" />
                  <span>Stream_ID: {videos[activeIndex].id.slice(0, 8)}...</span>
                  <Activity size={14} className="animate-bounce" />
                  <span>Bitrate: 45.2 MBPS</span>
                </div>
                
                <div className="absolute -bottom-16 right-0 flex items-center gap-4 text-crimson/60 font-mono text-[10px] uppercase tracking-[0.3em]">
                  <Shield size={14} />
                  <span>Encryption: AES-256</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className={`w-1 h-3 ${i <= activeIndex + 1 ? 'bg-crimson' : 'bg-white/10'}`} />
                    ))}
                  </div>
                </div>
              </div>

              <div className={videos[activeIndex].type === 'viral' ? 'max-w-sm mx-auto' : ''}>
                <VideoPod 
                  id={videos[activeIndex].id}
                  title={videos[activeIndex].title}
                  type={videos[activeIndex].type}
                  aspectRatio={videos[activeIndex].aspectRatio}
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 md:-px-20 z-30 pointer-events-none">
            <motion.button 
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="p-4 bg-crimson/10 border border-crimson/30 text-crimson rounded-full backdrop-blur-xl pointer-events-auto hover:bg-crimson hover:text-white transition-all shadow-[0_0_20px_rgba(255,0,0,0.2)]"
            >
              <ChevronLeft size={32} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="p-4 bg-crimson/10 border border-crimson/30 text-crimson rounded-full backdrop-blur-xl pointer-events-auto hover:bg-crimson hover:text-white transition-all shadow-[0_0_20px_rgba(255,0,0,0.2)]"
            >
              <ChevronRight size={32} />
            </motion.button>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-4 mt-20">
          {videos.map((_, i) => (
            <button 
              key={i}
              onClick={() => setActiveIndex(i)}
              className="group relative p-2"
            >
              <div className={`h-1 transition-all duration-500 ${i === activeIndex ? 'w-12 bg-crimson shadow-[0_0_10px_rgba(255,0,0,0.8)]' : 'w-4 bg-white/20 group-hover:bg-white/40'}`} />
              {i === activeIndex && (
                <motion.div 
                  layoutId="indicator"
                  className="absolute -top-4 left-1/2 -translate-x-1/2 text-[8px] font-mono text-crimson font-bold"
                >
                  0{i + 1}
                </motion.div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

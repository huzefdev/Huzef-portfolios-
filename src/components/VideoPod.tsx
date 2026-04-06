import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Play, Maximize2, X } from 'lucide-react';

interface VideoPodProps {
  id: string;
  title: string;
  type: 'cinematic' | 'high-energy' | 'gaming' | 'viral';
  aspectRatio?: string;
}

export default function VideoPod({ id, title, type, aspectRatio = 'aspect-video' }: VideoPodProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getOverlay = () => {
    switch (type) {
      case 'high-energy':
        return (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-32 bg-black/40 border border-white/10 rounded-full flex flex-col items-center justify-end p-2 overflow-hidden">
            <div className="text-[8px] font-mono text-crimson mb-1 uppercase">Retention</div>
            <motion.div 
              initial={{ height: '20%' }}
              animate={{ height: ['20%', '85%', '60%', '95%', '70%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-full bg-crimson rounded-full shadow-[0_0_10px_rgba(255,0,0,0.5)]"
            />
          </div>
        );
      case 'gaming':
        return (
          <div className="absolute inset-0 border-2 border-crimson/0 group-hover:border-crimson/50 transition-colors duration-500 pointer-events-none">
            <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(255,0,0,0.3)] animate-pulse" />
          </div>
        );
      case 'viral':
        return (
          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
            <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
              <motion.div 
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="h-full w-1/3 bg-crimson"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className={`group relative overflow-hidden rounded-xl bg-black border border-white/10 ${aspectRatio} cursor-pointer`}
        onClick={() => setIsExpanded(true)}
      >
        <iframe
          src={`https://drive.google.com/file/d/${id}/preview`}
          className="w-full h-full border-none opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none"
          allow="autoplay"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
          <h3 className="text-xl font-bold tracking-tighter uppercase italic">{title}</h3>
          <div className="flex items-center gap-2 text-crimson text-xs font-mono mt-2">
            <Play size={12} fill="currentColor" />
            <span>CLICK TO EXPAND</span>
          </div>
        </div>

        {getOverlay()}

        {type === 'viral' && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
             {/* Phone Mockup Frame for Viral Shorts */}
             <div className="w-[80%] h-[90%] border-4 border-white/10 rounded-[2rem] shadow-2xl" />
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <iframe
                src={`https://drive.google.com/file/d/${id}/preview`}
                className="w-full h-full border-none"
                allow="autoplay; fullscreen"
              />
              <button 
                onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}
                className="absolute top-6 right-6 p-3 bg-crimson text-white rounded-full hover:scale-110 transition-transform z-[110]"
              >
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

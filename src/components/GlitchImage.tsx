import React, { useState } from 'react';
import { motion } from 'motion/react';

interface GlitchImageProps {
  src: string;
  alt: string;
}

export default function GlitchImage({ src, alt }: GlitchImageProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <div 
      className="relative w-full h-full group perspective-1000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Sci-Fi Frame Elements */}
      <div className="absolute -inset-8 pointer-events-none z-0">
        {/* Rotating Rings */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border border-crimson/10 rounded-full"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 border border-white/5 rounded-full border-dashed"
        />
        
        {/* Corner Brackets */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-crimson/50" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-crimson/50" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-crimson/50" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-crimson/50" />

        {/* HUD Data Readouts */}
        <div className="absolute -top-12 left-0 font-mono text-[8px] text-crimson/40 uppercase tracking-widest">
          Target: Huzef_Shaikh // Status: Online
        </div>
        <div className="absolute -bottom-12 right-0 font-mono text-[8px] text-crimson/40 uppercase tracking-widest">
          Coord: 24.8607° N, 67.0011° E
        </div>
      </div>

      <motion.div 
        animate={{ 
          rotateX: mousePos.y * -20, 
          rotateY: mousePos.x * 20,
          scale: isHovered ? 1.05 : 1
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative w-full h-full overflow-hidden rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(255,0,0,0.1)] transform-style-3d"
      >
        {/* Main Image */}
        <motion.img 
          src={src}
          alt={alt}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        />

        {/* 3D Depth Layer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-crimson/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        {/* Glitch Layers - Simplified for performance */}
        {isHovered && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0, 0.6, 0] }}
              transition={{ duration: 0.3, repeat: Infinity }}
              className="absolute inset-0 bg-crimson/10 mix-blend-screen"
            />
            <motion.div 
              initial={{ x: 0 }}
              animate={{ x: [-2, 2, 0] }}
              transition={{ duration: 0.2, repeat: Infinity }}
              className="absolute inset-0 overflow-hidden opacity-30"
            >
              <img src={src} alt={alt} className="w-full h-full object-cover scale-105 translate-x-1" style={{ filter: 'hue-rotate(45deg) contrast(150%)' }} />
            </motion.div>
            
            {/* Lens Flare Effect - Simplified */}
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.4, scale: 1.2 }}
              className="absolute top-1/4 left-1/4 w-24 h-24 bg-white rounded-full blur-2xl pointer-events-none mix-blend-overlay"
            />
          </>
        )}

        {/* Scanning Line */}
        <motion.div 
          animate={{ top: ['0%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[1px] bg-crimson/50 shadow-[0_0_10px_rgba(255,0,0,0.8)] z-10"
        />

        {/* 3D Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.05)_1px,transparent_1px)] bg-[length:20px_20px] opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none" />

        {/* Scanline Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20" />
      </motion.div>
    </div>
  );
}



import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  Zap, 
  Palette, 
  Volume2, 
  BarChart3, 
  ExternalLink, 
  ChevronDown,
  Users,
  Trophy,
  Target
} from 'lucide-react';
import VideoCarousel from './components/VideoCarousel';
import SkillIcon from './components/SkillIcon';
import PricingCard from './components/PricingCard';
import TerminalFooter from './components/TerminalFooter';
import GlitchImage from './components/GlitchImage';
import DroneBot from './components/DroneBot';
import AudioSystem from './components/AudioSystem';
import Background3D from './components/Background3D';

export default function App() {
  const { scrollYProgress } = useScroll();

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <main className="relative min-h-screen bg-industrial overflow-x-hidden perspective-1000">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="transform-style-3d"
      >
        <Background3D />
        
        {/* Global Overlays */}
        <div className="grain" />
        <div className="fixed inset-0 pointer-events-none z-[100]">
          <div className="scanline" />
        </div>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-4">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative z-10 w-full max-w-7xl flex flex-col items-center text-center"
        >
          <div className="mb-16 w-64 h-64 md:w-96 md:h-96 relative">
            <GlitchImage 
              src="https://i.ibb.co/qY5XPLmB/IMG-20260329-092046-409.webp" 
              alt="Huzef Shaikh" 
            />
          </div>

          <h1 
            className="text-[12vw] md:text-[14xl] font-black uppercase tracking-tighter leading-[0.8] mb-6 italic glitch-text"
            data-text="HUZEF SHAIKH"
          >
            HUZEF SHAIKH
          </h1>
          
          <p className="text-lg md:text-2xl font-mono tracking-widest uppercase text-white/60 mb-12 max-w-2xl">
            Architecting <span className="text-crimson">High-Retention</span> Storytelling & <span className="text-crimson">Click-Dominant</span> Designs.
          </p>

          <motion.a 
            href="https://calendly.com/tonygamerz903/30min"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, backgroundColor: '#FFFFFF', color: '#FF0000' }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-crimson text-white font-black uppercase tracking-[0.2em] rounded-full shadow-[0_0_30px_rgba(255,0,0,0.3)] transition-all duration-300"
          >
            SECURE A SLOT
          </motion.a>
        </motion.div>

        {/* Background Accents */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-crimson rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-crimson rounded-full blur-[150px] animate-pulse delay-1000" />
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">Scroll to Strategy</span>
          <ChevronDown size={16} />
        </motion.div>

        <DroneBot />
      </section>

      {/* Showreel Section */}
      <section className="relative py-32 px-4 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
            <div className="space-y-4">
              <span className="text-crimson font-mono text-sm tracking-[0.3em] uppercase">Showreel System V3.0</span>
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">Live Showreel</h2>
            </div>
            <p className="text-white/40 max-w-md font-mono text-xs uppercase leading-relaxed">
              High-impact visual assets engineered for maximum retention and conversion across all digital platforms.
            </p>
          </div>

          <VideoCarousel />
        </div>
      </section>

      {/* Arsenal Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic mb-6">The Arsenal</h2>
            <div className="h-1 w-24 bg-crimson mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <SkillIcon 
              icon={<Palette size={48} />} 
              label="Advanced Color Grading" 
              delay={0}
            />
            <SkillIcon 
              icon={<Volume2 size={48} />} 
              label="Kinetic Sound Design" 
              delay={0.2}
            />
            <SkillIcon 
              icon={<BarChart3 size={48} />} 
              label="CTR Optimization" 
              delay={0.4}
            />
          </div>

          {/* Trust Metrics */}
          <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Mysterious Duniya", reach: "6.6M", icon: <Users /> },
              { name: "Robotics Kanti", reach: "900K", icon: <Trophy /> },
              { name: "Disturban", reach: "1M", icon: <Target /> }
            ].map((partner, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-10 bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center text-center gap-4"
              >
                <div className="text-crimson/40">{partner.icon}</div>
                <h3 className="text-2xl font-black uppercase tracking-tighter italic">{partner.name}</h3>
                <div className="text-4xl font-black text-crimson italic">{partner.reach}</div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-white/40">High-Impact Partner</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative py-32 px-4 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <span className="text-crimson font-mono text-sm tracking-[0.3em] uppercase">Investment Strategy</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic mt-4">Pricing Models</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <PricingCard 
              title="Premium Edit" 
              price="100" 
              features={[
                "Advanced Color Grading",
                "Kinetic Sound Design",
                "High-Retention Storytelling",
                "4K Production Quality",
                "Unlimited Revisions"
              ]}
              isFeatured
            />
            <PricingCard 
              title="Click-Dominant" 
              price="60" 
              features={[
                "CTR Optimized Thumbnails",
                "A/B Testing Strategy",
                "High-Contrast Visuals",
                "Psychological Triggers",
                "24h Delivery"
              ]}
            />
          </div>
        </div>
      </section>

      <TerminalFooter />
      <AudioSystem />
      
      {/* Global Visual Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[150] shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]" />
      <div className="fixed inset-0 pointer-events-none z-[150] bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </motion.div>
    </main>
  );
}


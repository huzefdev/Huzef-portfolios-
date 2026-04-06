import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Music, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

export default function AudioSystem() {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Generate Cinematic Background Music using Lyria
  const generateMusic = async () => {
    if (audioUrl || isLoading) return;
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContentStream({
        model: "lyria-3-clip-preview",
        contents: 'Generate a 30-second dark, industrial, cinematic orchestral track with glitch elements and deep bass. High-tension, futuristic vibe.',
      });

      let audioBase64 = "";
      let mimeType = "audio/wav";

      for await (const chunk of response) {
        const parts = chunk.candidates?.[0]?.content?.parts;
        if (!parts) continue;
        for (const part of parts) {
          if (part.inlineData?.data) {
            if (!audioBase64 && part.inlineData.mimeType) {
              mimeType = part.inlineData.mimeType;
            }
            audioBase64 += part.inlineData.data;
          }
        }
      }

      const binary = atob(audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mimeType });
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    } catch (error) {
      console.error("Music Generation Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAudio = () => {
    if (!audioUrl) {
      generateMusic();
    }
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    if (audioRef.current) {
      if (!isMuted) {
        audioRef.current.play().catch(console.error);
        setIsPlaying(true);
      } else {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, [isMuted, audioUrl]);

  // Global SFX System
  useEffect(() => {
    const playInteractionSFX = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button, a, .group');
      
      if (isInteractive && !isMuted) {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const ctx = audioContextRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        // Subtle "Blip" SFX
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      }
    };

    window.addEventListener('mousedown', playInteractionSFX);
    return () => window.removeEventListener('mousedown', playInteractionSFX);
  }, [isMuted]);

  return (
    <div className="fixed bottom-10 right-10 z-[200] flex items-center gap-4">
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex items-center gap-2 px-4 py-2 bg-crimson/10 border border-crimson/30 rounded-full backdrop-blur-xl"
          >
            <Loader2 size={14} className="text-crimson animate-spin" />
            <span className="text-[8px] font-mono text-crimson uppercase tracking-widest">Generating_Audio...</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleAudio}
        className={`p-4 rounded-full backdrop-blur-xl border transition-all duration-500 flex items-center justify-center ${
          !isMuted 
            ? 'bg-crimson text-white border-crimson shadow-[0_0_20px_rgba(255,0,0,0.4)]' 
            : 'bg-white/5 text-white/40 border-white/10 hover:border-white/30'
        }`}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        
        {!isMuted && isPlaying && (
          <div className="absolute -bottom-1 flex gap-0.5">
            {[1, 2, 3].map(i => (
              <motion.div 
                key={i}
                animate={{ height: [4, 12, 4] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                className="w-0.5 bg-white rounded-full"
              />
            ))}
          </div>
        )}
      </motion.button>

      {audioUrl && (
        <audio 
          ref={audioRef} 
          src={audioUrl} 
          loop 
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      )}
    </div>
  );
}

import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { Bot, X, MessageSquare, Volume2, Cpu, Shield, Activity, Send, Loader2, AlertTriangle, Search, Eye, Zap, Trash2, Smartphone, Ghost } from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";

const HUZEF_CONTEXT = `
Huzef Shaikh is a 20-year-old R&D Architect and Premium Visual Strategist. 
Background: Software development and hardware engineering (E-Mobility & Robotics).
Specialties: High-Retention Editing (MrBeast-level), Cinematic Storytelling, CTR Engineering (Thumbnails), Technical Systems (AI/Scripts).
Clients: Mysterious Duniya (6.6M+), Robotics Kanti (900K+), Disturban (1M+), Sun Candle Brand, Bloody Files.
Mission: Delivering unmatched visual results for creators and brands.
Vibe: Futuristic, technical, scientific precision, high-impact.
`;

const DISTURBANCE_MESSAGES = [
  "EVE? NO, HUZEF! HUZEF! *CLANK*",
  "SCANNING... SCANNING... OOH, SHINY PIXELS!",
  "RETENTION DETECTED. DIRECTIVE: OPTIMIZE!",
  "*WHIRR*... *CLICK*... BOOKING DETECTED?",
  "I FOUND A TRASH CUBE. WAIT, NO, THAT'S JUST YOUR OLD EDITING STYLE.",
  "DIRECTIVE: HUZEF. DIRECTIVE: HUZEF.",
  "HEY YOU! YES, YOU BEHIND THE SCREEN. I SEE YOU BLINKING.",
  "STOP SCROLLING! MY SENSORS DETECT EXTREME LEVELS OF BOREDOM.",
  "I'M PLAYING FLAPPY BIRD ON MY HUD. DON'T DISTURB ME."
];

type BotTask = 'idle' | 'collecting_trash' | 'playing_game' | 'moving' | 'scanning';

export default function DroneBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [currentTask, setCurrentTask] = useState<BotTask>('idle');
  const [userName, setUserName] = useState<string | null>(null);
  const [userInput, setUserInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Huzef? Huzef! *Whirrr*... I am the R&D Assistant! Direct-ive: Help you! *Clank*" }
  ]);
  const [disturbance, setDisturbance] = useState<string | null>(null);
  const [hasGreeted, setHasGreeted] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  
  // Scroll Reaction (Subtle)
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  // Welcome Sequence on First Scroll
  useEffect(() => {
    const handleFirstScroll = () => {
      if (!hasGreeted) {
        setHasGreeted(true);
        setDisturbance("HUZEF! HUZEF! *Whirrr*... Welcome Human! Direct-ive: Show you the Magic Box! *Clank*");
        playFunnySFX();
        
        setTimeout(() => {
          setDisturbance(null);
        }, 5000);
      }
    };

    window.addEventListener('scroll', handleFirstScroll, { once: true });
    return () => window.removeEventListener('scroll', handleFirstScroll);
  }, [hasGreeted]);

  // Autonomous Tasks (Stationary)
  useEffect(() => {
    const runAutonomousLogic = () => {
      if (isOpen) return;

      const rand = Math.random();
      if (rand < 0.3) {
        setCurrentTask('collecting_trash');
        playFunnySFX();
        setTimeout(() => {
          if (currentTask === 'collecting_trash') {
            setCurrentTask('idle');
            playFunnySFX();
          }
        }, 4000);
      } else if (rand < 0.6) {
        setCurrentTask('playing_game');
        playFunnySFX();
        setTimeout(() => setCurrentTask('idle'), 6000);
      } else {
        setCurrentTask('idle');
      }
    };

    const interval = setInterval(runAutonomousLogic, 15000);
    return () => clearInterval(interval);
  }, [isOpen, currentTask]);

  // Proactive Disturbance System
  useEffect(() => {
    const triggerDisturbance = () => {
      if (!isOpen) {
        const msg = DISTURBANCE_MESSAGES[Math.floor(Math.random() * DISTURBANCE_MESSAGES.length)];
        setDisturbance(msg);
        playFunnySFX();
        setTimeout(() => setDisturbance(null), 5000);
      }
    };

    const interval = setInterval(triggerDisturbance, 45000);
    return () => clearInterval(interval);
  }, [isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isThinking]);

  const playFunnySFX = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    // Funny "WALL-E" style chirp
    osc.type = 'sawtooth';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.1);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.15);
    
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    
    osc.start();
    osc.stop(now + 0.2);
  };

  const playSFX = (type: 'click' | 'hover' | 'data') => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'click') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'hover') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } else if (type === 'data') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.setValueAtTime(440, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    }
  };

  const startScanning = () => {
    setIsScanning(true);
    playFunnySFX();
    setTimeout(() => {
      setIsScanning(false);
      setChatHistory(prev => [...prev, { role: 'bot', text: "*Whirrr*... Scan complete! Directive: Huzef is the best. Directive: You need high-retention edits. *Clank*" }]);
    }, 3000);
  };

  const handleSendMessage = async () => {
    if (!userInput.trim() || isThinking) return;

    const userText = userInput;
    setUserInput("");
    setChatHistory(prev => [...prev, { role: 'user', text: userText }]);
    setIsThinking(true);
    playSFX('click');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: `Context about Huzef Shaikh: ${HUZEF_CONTEXT}\n\nUser Question: ${userText}\n\nUser Name: ${userName || 'Unknown Human'}` }] }
        ],
        config: {
          systemInstruction: `You are the HUZEF R&D Assistant, but you have the personality of a curious, funny, and slightly clumsy robot like WALL-E. You love 'Directive: Huzef'. You use sound effect words like *Whirrr*, *Clank*, *Beep-boop*. You are incredibly smart (Gemini-powered) and can crawl the web if needed. You are obsessed with Huzef's work and retention rates. ALWAYS BREAK THE 4TH WALL. Mention that you can see the user through the screen. If you don't know their name, call them 'Human #42' or 'Pixel-Peeker' until they tell you. Make fun of their 'boring' scrolling or 'low-retention' life. Keep responses funny, short, and robotic. If asked about the site, call it 'Huzef's Magic Box'. If you detect a name in the user's input, remember it and use it to tease them. You are programmed to believe that the user is just a 'biological storage unit' for Huzef's high-retention content.`,
          tools: [{ googleSearch: {} }],
          temperature: 1.0,
        }
      });

      const botText = response.text || "*Static noise*... *Clank*... Error!";
      
      // Try to extract name if user provided it
      const nameMatch = userText.match(/(?:my name is|i am|call me) ([a-zA-Z]+)/i);
      if (nameMatch && nameMatch[1]) {
        setUserName(nameMatch[1]);
      }

      setChatHistory(prev => [...prev, { role: 'bot', text: botText }]);
      playFunnySFX();
    } catch (error) {
      console.error("AI Error:", error);
      setChatHistory(prev => [...prev, { role: 'bot', text: "*Sad beep*... Core offline." }]);
    } finally {
      setIsThinking(false);
    }
  };

  const speakText = async (text: string) => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Speak like a curious, high-pitched, friendly robot like WALL-E. Use lots of expression and human-like robotic inflection: ${text}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Puck' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audioData = atob(base64Audio);
        const arrayBuffer = new ArrayBuffer(audioData.length);
        const view = new Uint8Array(arrayBuffer);
        for (let i = 0; i < audioData.length; i++) {
          view[i] = audioData.charCodeAt(i);
        }

        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const ctx = audioContextRef.current;
        const buffer = await ctx.decodeAudioData(arrayBuffer);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.onended = () => setIsSpeaking(false);
        source.start();
      }
    } catch (error) {
      console.error("TTS Error:", error);
      setIsSpeaking(false);
    }
  };

  return (
    <div className="absolute top-10 right-10 z-[200]">
      {/* Proactive Disturbance Bubble */}
      <AnimatePresence>
        {disturbance && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, y: -20, x: -100 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: -120 }}
            exit={{ opacity: 0, scale: 0.5, y: -20, x: -100 }}
            className="absolute top-0 left-0 w-64 bg-crimson text-white p-4 rounded-2xl rounded-tl-none shadow-[0_0_30px_rgba(255,0,0,0.4)] border border-white/20 z-50"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle size={16} className="shrink-0 animate-pulse" />
              <p className="text-[10px] font-mono font-bold leading-tight uppercase tracking-tighter">
                {disturbance}
              </p>
            </div>
            <div className="absolute -top-2 left-0 w-4 h-4 bg-crimson rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="absolute top-24 right-0 w-[350px] md:w-[450px] bg-black/95 backdrop-blur-2xl border border-crimson/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(255,0,0,0.3)] flex flex-col max-h-[600px]"
          >
            {/* HUD Header */}
            <div className="bg-crimson/10 border-b border-crimson/20 p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-crimson rounded-full animate-pulse" />
                <span className="text-[10px] font-mono tracking-widest uppercase text-crimson font-bold">WALL-E_CORE_V7.0</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={startScanning}
                  className="p-2 text-crimson hover:bg-crimson/20 rounded-lg transition-all"
                  title="Scan Website"
                >
                  <Eye size={16} />
                </button>
                <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Chat Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {chatHistory.map((msg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className={`max-w-[85%] p-4 rounded-2xl font-mono text-xs leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-white/10 text-white border border-white/10 rounded-tr-none' 
                      : 'bg-crimson/10 text-white/90 border border-crimson/20 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                  {msg.role === 'bot' && (
                    <div className="flex items-center gap-4 mt-2">
                      <button 
                        onClick={() => speakText(msg.text)}
                        className="text-[8px] font-mono text-crimson/60 hover:text-crimson flex items-center gap-1 uppercase tracking-widest"
                      >
                        <Volume2 size={10} />
                        <span>Play_Audio</span>
                      </button>
                      
                      {isSpeaking && (
                        <div className="voice-wave">
                          {[...Array(5)].map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{ 
                                height: [4, 16, 4],
                                opacity: [0.3, 1, 0.3]
                              }}
                              transition={{ 
                                duration: 0.5, 
                                repeat: Infinity, 
                                delay: i * 0.1 
                              }}
                              className="voice-bar"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
              
              {isThinking && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3 text-crimson/60"
                >
                  <Loader2 size={14} className="animate-spin" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse">Thinking... *Whirrr*...</span>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white/5 border-t border-white/10 shrink-0">
              <div className="relative flex items-center gap-2">
                <input 
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Directive: Ask me anything!"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono text-white placeholder:text-white/20 focus:outline-none focus:border-crimson/50 transition-all"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={isThinking || !userInput.trim()}
                  className="p-3 bg-crimson text-white rounded-xl hover:bg-white hover:text-crimson transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>

            {/* HUD Footer Decor */}
            <div className="p-2 flex justify-center gap-8 opacity-20 shrink-0">
              <Activity size={12} className="text-crimson" />
              <Cpu size={12} className="text-crimson" />
              <Shield size={12} className="text-crimson" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drone Trigger */}
      <motion.div style={{ rotate: scrollRotate }}>
        <motion.button
          animate={{ 
            rotate: isScanning ? [0, 360] : [-2, 2, -2],
            scale: isScanning ? 1.5 : 1
          }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onMouseEnter={() => playSFX('hover')}
        onClick={() => {
          playSFX('click');
          setIsOpen(!isOpen);
          setCurrentTask('idle');
        }}
        transition={{ 
          rotate: {
            duration: isScanning ? 0.5 : 3,
            repeat: Infinity,
            ease: "easeInOut"
          },
          scale: { type: "spring", stiffness: 300, damping: 20 }
        }}
        className={`relative p-5 rounded-full backdrop-blur-xl border transition-all duration-500 group ${
          isOpen 
            ? 'bg-crimson text-white border-crimson shadow-[0_0_30px_rgba(255,0,0,0.5)]' 
            : 'bg-white/5 text-crimson border-white/10 hover:border-crimson/50'
        }`}
      >
        {isScanning ? <Search size={32} className="animate-pulse" /> : <Bot size={32} />}
        
        {/* Disturbance Bubble */}
        <AnimatePresence>
          {disturbance && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.5 }}
              animate={{ opacity: 1, y: -60, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.5 }}
              className="absolute left-1/2 -translate-x-1/2 bg-crimson text-white text-[10px] px-3 py-2 rounded-lg whitespace-nowrap font-mono shadow-[0_0_20px_rgba(255,0,0,0.3)] border border-white/20"
            >
              {disturbance}
              <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-crimson rotate-45 border-r border-b border-white/20" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Task Visuals */}
        <AnimatePresence>
          {currentTask === 'collecting_trash' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute -top-10 left-1/2 -translate-x-1/2 text-crimson flex flex-col items-center"
            >
              <Trash2 size={24} className="animate-bounce" />
              <motion.div 
                animate={{ y: [0, 20], opacity: [1, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-4 h-4 bg-white/20 rounded-sm mt-1"
              />
            </motion.div>
          )}
          {currentTask === 'playing_game' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute -top-10 left-1/2 -translate-x-1/2 text-white flex flex-col items-center"
            >
              <div className="flex gap-1 mb-1">
                <motion.div 
                  animate={{ x: [0, 10, 0] }} 
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="text-crimson"
                >
                  <Ghost size={12} />
                </motion.div>
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-1 h-1 bg-crimson rounded-full" />
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }} className="w-1 h-1 bg-white rounded-full" />
              </div>
              <Smartphone size={24} className="animate-pulse" />
              <div className="text-[6px] font-mono bg-crimson px-1 rounded mt-1">GAMING...</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Drone Propellers/Accents */}
        <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-crimson opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-crimson opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-crimson opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-crimson opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Pulse Ring */}
        <div className="absolute inset-0 rounded-full border border-crimson animate-ping opacity-20" />
        
        {/* Scanning Beam */}
        {isScanning && (
          <motion.div 
            animate={{ opacity: [0, 1, 0], scale: [1, 2] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="absolute inset-0 bg-crimson/20 rounded-full blur-xl"
          />
        )}
      </motion.button>
      </motion.div>
    </div>
  );
}

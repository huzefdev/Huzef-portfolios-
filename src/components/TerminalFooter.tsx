import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Terminal, Github, Mail, Linkedin, Twitter, Instagram } from 'lucide-react';

export default function TerminalFooter() {
  const [lines, setLines] = useState<string[]>([]);
  const terminalLines = [
    "tonventurebusiness@gmail.com linked...",
    "fetching github status...",
    "awaiting creative brief...",
    "optimizing retention algorithms...",
    "visual strategist online: huzef_shaikh",
    "ready for high-impact collaboration."
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < terminalLines.length) {
        setLines(prev => [...prev, terminalLines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-black border-t border-white/10 p-10 md:p-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-10">
          <div className="flex items-center gap-4 text-crimson">
            <Terminal size={32} />
            <h2 className="text-3xl font-black uppercase tracking-tighter italic">Terminal V4.2</h2>
          </div>
          
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 font-mono text-xs md:text-sm text-white/60 space-y-2 min-h-[200px]">
            {lines.map((line, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-4"
              >
                <span className="text-crimson shrink-0">➜</span>
                <span>{line}</span>
              </motion.div>
            ))}
            <motion.div 
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="w-2 h-4 bg-crimson inline-block ml-1"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-white/40 text-[10px] font-mono tracking-widest uppercase">Connect with Strategy</h3>
            <div className="flex gap-6">
              {[
                { icon: <Mail size={24} />, href: "mailto:tonventurebusiness@gmail.com" },
                { icon: <Instagram size={24} />, href: "https://www.instagram.com/tonwild_huzef?igsh=Nm15b3Q2Y3kya3Zp" },
                { icon: <Twitter size={24} />, href: "#" },
                { icon: <Linkedin size={24} />, href: "#" },
                { icon: <Github size={24} />, href: "#" }
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.2, color: '#FF0000' }}
                  className="text-white/60 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-white/20 uppercase tracking-widest">
            <span>© 2026 HUZEF SHAIKH. ALL RIGHTS RESERVED.</span>
            <span>DESIGNED BY GOD-TIER CREATIVE DIRECTOR</span>
          </div>
        </div>
      </div>
      
      {/* Background Scanline */}
      <div className="scanline" />
    </footer>
  );
}

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import React from 'react';

interface PricingCardProps {
  title: string;
  price: string;
  features: string[];
  isFeatured?: boolean;
}

export default function PricingCard({ title, price, features, isFeatured = false }: PricingCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      whileHover={{ scale: 1.02 }}
      className={`relative p-8 rounded-3xl backdrop-blur-2xl border transition-all duration-500 flex flex-col h-full perspective-1000 ${
        isFeatured 
          ? 'bg-crimson/10 border-crimson/30 shadow-[0_0_40px_rgba(255,0,0,0.1)]' 
          : 'bg-white/5 border-white/10'
      }`}
    >
      <div style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }} className="h-full flex flex-col">
        {isFeatured && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-crimson text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
            Most Popular
          </div>
        )}

        <div className="mb-8">
          <h3 className="text-2xl font-black uppercase tracking-tighter italic mb-2">{title}</h3>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-black text-crimson italic">${price}</span>
            <span className="text-white/40 text-xs font-mono uppercase">/ Project</span>
          </div>
        </div>

        <ul className="space-y-4 mb-10 flex-grow">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-white/70">
              <Check size={16} className="text-crimson shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <motion.button 
          whileTap={{ scale: 0.95 }}
          className={`w-full py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${
            isFeatured 
              ? 'bg-crimson text-white hover:bg-white hover:text-crimson' 
              : 'bg-white/10 text-white hover:bg-crimson'
          }`}
        >
          <span>GET STARTED</span>
          <ArrowRight size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
}

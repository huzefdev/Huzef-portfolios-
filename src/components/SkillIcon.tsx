import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import React, { ReactNode } from 'react';

interface SkillIconProps {
  icon: ReactNode;
  label: string;
  delay?: number;
}

export default function SkillIcon({ icon, label, delay = 0 }: SkillIconProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);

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
      initial={{ y: 0 }}
      animate={{ y: [-10, 10, -10] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      className="group relative flex flex-col items-center gap-4 p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-crimson/10 hover:border-crimson/50 transition-all duration-500 perspective-1000"
    >
      <div style={{ transform: "translateZ(50px)" }} className="text-crimson group-hover:scale-125 transition-transform duration-500">
        {icon}
      </div>
      <span style={{ transform: "translateZ(30px)" }} className="text-[10px] font-mono tracking-widest uppercase text-white/60 group-hover:text-white transition-colors">
        {label}
      </span>
      
      {/* 3D Effect Shadow */}
      <div className="absolute -bottom-4 w-1/2 h-2 bg-crimson/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}

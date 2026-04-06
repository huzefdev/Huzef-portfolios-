import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';

export default function Background3D() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const rotateX = useTransform(springY, [-500, 500], [10, -10]);
  const rotateY = useTransform(springX, [-500, 500], [-10, 10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 perspective-1000 overflow-hidden">
      <motion.div 
        style={{ rotateX, rotateY }}
        className="absolute inset-[-10%] opacity-10 transform-style-3d"
      >
        {/* 3D Grid - Simplified */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.1)_1px,transparent_1px)] bg-[length:150px_150px] [transform:rotateX(60deg)_translateZ(-200px)]" />
        
        {/* Floating Particles - Reduced count for performance */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 2000 - 1000, 
              y: Math.random() * 2000 - 1000, 
              z: Math.random() * -800 
            }}
            animate={{ 
              y: [null, Math.random() * 50 - 25],
            }}
            transition={{ duration: 8 + Math.random() * 8, repeat: Infinity, ease: "linear" }}
            className="absolute w-1 h-1 bg-crimson rounded-full shadow-[0_0_8px_#FF0000]"
          />
        ))}
      </motion.div>
    </div>
  );
}

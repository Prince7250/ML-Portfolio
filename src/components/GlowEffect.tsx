import { motion, useSpring, useMotionValue } from 'motion/react';
import { useEffect } from 'react';

export default function GlowEffect() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for the glow animation
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Primary subtle glow */}
      <motion.div
        style={{
          left: springX,
          top: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none z-0"
      />
      
      {/* Secondary sharper follow spot */}
      <motion.div
        style={{
          left: springX,
          top: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed w-[100px] h-[100px] bg-brand-primary/10 rounded-full blur-[40px] pointer-events-none z-0"
      />
    </>
  );
}

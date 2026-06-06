import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MapPin } from 'lucide-react';

interface ParallaxDividerProps {
  image: string;
  tag?: string;
  title: string;
  subtitle: string;
}

export const ParallaxDivider: React.FC<ParallaxDividerProps> = ({
  image,
  tag = 'PASSAGE',
  title,
  subtitle,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Monitor scroll progress relative to this specific divider's intersection with the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Calculate deep background shift (Parallax direction: slides slower than context)
  const y = useTransform(scrollYProgress, [0, 1], [-130, 130]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1.35]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 0.8, 0.8, 0.6]);

  return (
    <div
      ref={containerRef}
      className="relative h-[320px] sm:h-[400px] w-full overflow-hidden flex items-center justify-center border-y border-white/10 bg-[#051428]"
    >
      {/* Background Parallax Layer */}
      <div className="absolute inset-0 z-0">
        <motion.img
          style={{ y, scale, opacity }}
          src={image}
          alt="Parallax Scenic Corridor"
          className="absolute inset-0 w-full h-[150%] object-cover object-center select-none pointer-events-none brightness-50"
          referrerPolicy="no-referrer"
        />
        {/* Subtle high-contrast cinematic color overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#071A35] via-[#071A35]/30 to-[#071A35]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071A35] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#071A35] to-transparent" />
      </div>

      {/* Floating Glassmorphic Travel Caption Card */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center select-none pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="bg-slate-900/40 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl inline-block max-w-[90vw]"
        >
          <div className="flex items-center justify-center space-x-2 text-[#38BDF8] text-[10px] sm:text-xs font-mono tracking-[0.3em] uppercase mb-4">
            <MapPin size={12} className="animate-pulse" />
            <span>{tag}</span>
          </div>
          <h3 className="text-xl sm:text-3xl lg:text-4xl font-sans font-extrabold text-white tracking-tight mb-3 sm:mb-4 drop-shadow-md leading-tight">
            {title}
          </h3>
          <p className="text-white/70 font-sans font-light text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoPlayRef = useRef<(() => void) | null>(null);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    autoPlayRef.current = handleNext;
  });

  useEffect(() => {
    const timer = setInterval(() => {
      if (autoPlayRef.current) {
        autoPlayRef.current();
      }
    }, 6000); // Automatical scroll every 6 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="testimonials"
      className="py-24 bg-[#051428] relative overflow-hidden text-white"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[-10%] w-[350px] h-[350px] bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="text-[#38BDF8] text-xs font-mono tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase">
              Vouched Commends
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mt-4">
            Loved By Group Adventurers
          </h2>
          <p className="text-white/60 font-sans font-light mt-4 text-base sm:text-lg">
            Do not just take our word for it. Read raw unfiltered reviews from multi-generational families, peak trekking leaders, and corporate offsite planners across India.
          </p>
        </div>

        {/* Carousel glass screen content */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-12">
          
          <div className="relative overflow-hidden min-h-[340px] flex items-center justify-center bg-white/5 border border-white/10 p-8 sm:p-14 rounded-3xl backdrop-blur-md shadow-2xl">
            {/* Quote watermark background */}
            <Quote className="absolute right-8 bottom-8 text-white/[0.03] w-48 h-48 pointer-events-none z-0" />
            
            <AnimatePresence mode="wait">
              <motion.div
                id={`testimonial-card-${TESTIMONIALS[activeIndex].id}`}
                key={activeIndex}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 select-none text-center flex flex-col items-center"
              >
                
                {/* 5 Star Stars block */}
                <div className="flex items-center space-x-1 mb-6">
                  {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, st_idx) => (
                    <Star key={st_idx} fill="#F59E0B" className="text-amber-500" size={18} />
                  ))}
                </div>

                {/* Main Review text */}
                <blockquote className="text-lg sm:text-xl lg:text-2xl font-sans font-light text-white/90 italic leading-relaxed max-w-2xl mb-8">
                  "{TESTIMONIALS[activeIndex].review}"
                </blockquote>

                {/* User info drawer */}
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#38BDF8] shadow-md shadow-[#38BDF8]/15">
                    <img
                      src={TESTIMONIALS[activeIndex].avatar}
                      alt={TESTIMONIALS[activeIndex].name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="font-sans font-bold text-white text-base leading-snug">
                      {TESTIMONIALS[activeIndex].name}
                    </h4>
                    <span className="text-xs font-mono text-[#38BDF8] tracking-wider block">
                      {TESTIMONIALS[activeIndex].role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Steer Control Navigation arrows */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              id="slider-control-prev"
              onClick={handlePrev}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all border border-white/5 hover:border-white/15"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            
            {/* Slide bullet indicators */}
            <div className="flex items-center space-x-2">
              {TESTIMONIALS.map((_, dot_idx) => (
                <button
                  id={`slider-dot-${dot_idx}`}
                  key={dot_idx}
                  onClick={() => setActiveIndex(dot_idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === dot_idx ? 'bg-[#38BDF8] w-6' : 'bg-white/20 w-2.5'
                  }`}
                  aria-label={`Go to slide ${dot_idx + 1}`}
                />
              ))}
            </div>

            <button
              id="slider-control-next"
              onClick={handleNext}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all border border-white/5 hover:border-white/15"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

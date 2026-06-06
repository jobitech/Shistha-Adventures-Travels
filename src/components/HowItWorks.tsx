import React from 'react';
import { motion } from 'motion/react';
import { ROADMAP_STEPS } from '../data';
import { LucideIcon } from './LucideIcon';

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="py-24 bg-[#071A35] relative overflow-hidden text-white border-y border-white/5"
    >
      {/* Dynamic Grid Background decoration */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="text-[#38BDF8] text-xs font-mono tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase">
              Effortless Booking Protocol
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mt-4">
            How Your Journey Begins
          </h2>
          <p className="text-white/60 font-sans font-light mt-4 text-base sm:text-lg">
            Say goodbye to rigid reservation forms, hidden taxes, and frustrating payment failures. We have simplified group booking to general human conversation.
          </p>
        </div>

        {/* Animated Connected Timeline Steps */}
        <div className="relative mt-16">
          
          {/* Horizontal Connection Thread Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-1 bg-gradient-to-r from-blue-900 via-[#38BDF8]/30 to-emerald-900 transform -translate-y-1/2 z-0 rounded-full" />
          
          {/* Timeline Grid columns */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 relative z-10">
            {ROADMAP_STEPS.map((stepItem, idx) => (
              <motion.div
                id={`roadmap-step-block-${stepItem.step}`}
                key={stepItem.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Visual Step Marker with Glowing borders */}
                <div className="relative mb-6">
                  {/* Outer Step Index Ring */}
                  <div className="absolute inset-0 rounded-full bg-[#071A35]/80 border-4 border-[#38BDF8]/40 animate-ping group-hover:block hidden duration-3000 pointer-events-none" />
                  
                  {/* Main Icon Circle */}
                  <div className="w-16 h-16 rounded-full bg-slate-900 border-2 border-white/20 select-none group-hover:border-[#38BDF8] group-hover:bg-[#38BDF8]/10 transition-all duration-300 flex items-center justify-center text-[#38BDF8] shadow-xl relative z-10">
                    <LucideIcon name={stepItem.iconName} size={24} />
                  </div>

                  {/* Absolute Badge Step marker */}
                  <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#38BDF8] text-[#071A35] font-mono text-xs font-bold flex items-center justify-center shadow-md">
                    {stepItem.step}
                  </div>
                </div>

                {/* Step Text Fields */}
                <div className="space-y-2 max-w-xs">
                  <h3 className="text-lg font-sans font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {stepItem.title}
                  </h3>
                  <p className="text-white/60 font-sans font-light text-xs sm:text-sm leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

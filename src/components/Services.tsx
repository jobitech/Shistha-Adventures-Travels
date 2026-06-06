import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data';
import { LucideIcon } from './LucideIcon';
import { getVehicleWhatsAppURL, getGenericWhatsAppURL } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Services: React.FC = () => {
  const handleInquire = (title: string) => {
    const text = encodeURIComponent(
      `Hello Shistha Adventures & Travels,\n\nI would like to inquire about your "${title}" package. Please share details and pricing.`
    );
    window.open(`https://wa.me/919625333109?text=${text}`, '_blank');
  };

  return (
    <section
      id="services"
      className="py-24 bg-[#071A35] relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute top-[10%] right-[-10%] w-[350px] h-[350px] bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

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
              Elite Cruising & Tours
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-white tracking-tight mt-4"
          >
            Our Handcrafted Travel Experiences
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 font-sans text-base sm:text-lg font-light mt-4"
          >
            Whether it is an off-grid mountain trek, corporate offsite group haul, or a luxury cruise in Force Urbania, we guarantee premium travel and reliable captains.
          </motion.p>
        </div>

        {/* Services Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv, idx) => (
            <motion.div
              id={`service-card-${srv.id}`}
              key={srv.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="bg-white/5 border border-white/10 hover:border-[#38BDF8]/40 hover:bg-white/8 transition-all duration-300 rounded-3xl overflow-hidden shadow-xl flex flex-col group"
            >
              {/* Cover Image container */}
              <div className="h-56 relative overflow-hidden">
                <div className="absolute inset-0 bg-[#071A35]/35 group-hover:bg-transparent z-10 transition-colors duration-300" />
                <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#071A35] to-transparent z-10" />
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#071A35]/80 backdrop-blur-md border border-white/10 rounded-2xl p-3 z-20 flex items-center justify-center">
                  <LucideIcon name={srv.iconName} className="text-[#38BDF8]" size={20} />
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#38BDF8]/80 font-bold uppercase block mb-2">
                    {srv.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-sans font-bold text-white group-hover:text-[#38BDF8] transition-colors mb-2.5">
                    {srv.title}
                  </h3>
                  <p className="text-white/65 font-sans font-light text-sm sm:text-base leading-relaxed mb-6">
                    {srv.shortDesc}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/5">
                  <button
                    id={`service-inquire-${srv.id}`}
                    onClick={() => handleInquire(srv.title)}
                    className="flex items-center justify-center space-x-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold font-sans py-3 px-5 rounded-2xl text-sm transition-colors shadow-lg shadow-emerald-500/15"
                  >
                    <WhatsAppIcon size={16} className="text-white" />
                    <span>Inquire on WhatsApp</span>
                  </button>
                  <p className="text-center text-[11px] text-white/40 font-mono">
                    Instant custom itinerary available
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, ShieldCheck, Check, Flame, Snowflake, Tv, Disc } from 'lucide-react';
import { VEHICLES } from '../data';
import { Vehicle } from '../types';
import { getVehicleWhatsAppURL } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';

export const VehicleShowcase: React.FC = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(VEHICLES[0]);

  const handleBookNow = (name: string) => {
    window.open(getVehicleWhatsAppURL(name), '_blank');
  };

  return (
    <section
      id="vehicles"
      className="py-24 bg-[#051428] relative overflow-hidden text-white"
    >
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-[#38BDF8] text-xs font-mono tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase">
              Premium Cruiser Fleet
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mt-4">
              Explore Our Luxury Vehicles
            </h2>
            <p className="text-white/60 font-sans font-light mt-3 text-base sm:text-lg">
              Every vehicle in our fleet represents the height of safety, space, and premium road comfort. Ideal for families, adventure clubs, and corporate offsites.
            </p>
          </div>
          
          {/* Quick Filter Pill Switcher */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-white/5 p-1.5 rounded-2xl border border-white/5">
            {VEHICLES.map((veh) => (
              <button
                id={`filter-vehicle-btn-${veh.id}`}
                key={veh.id}
                onClick={() => setSelectedVehicle(veh)}
                className={`py-2 px-4 rounded-xl font-sans font-semibold text-xs tracking-wider uppercase transition-all duration-300 ${
                  selectedVehicle.id === veh.id
                    ? 'bg-[#38BDF8] text-[#071A35] shadow-lg shadow-[#38BDF8]/20'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {veh.capacity <= 12 ? '12 Seater' : veh.capacity <= 17 ? '16/17 Seater' : '20 Seater'}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Display Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Vehicle Image Container with elegant details & indicators */}
          <div className="lg:col-span-7 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                id={`display-vehicle-${selectedVehicle.id}`}
                key={selectedVehicle.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-3xl overflow-hidden aspect-[16/10] shadow-25 border border-white/10 group/vehicle3d cursor-crosshair bg-[#041122]"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  e.currentTarget.style.transform = `perspective(1000px) rotateY(${x * 12}deg) rotateX(${y * -12}deg) scale3d(1.01, 1.01, 1.01)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A35]/65 via-transparent to-transparent z-10 pointer-events-none" />
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  className="w-full h-full object-cover group-hover/vehicle3d:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating capacity indicator */}
                <div className="absolute top-4 right-4 bg-[#071A35]/90 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5 flex items-center space-x-2 z-20">
                  <Users size={16} className="text-[#38BDF8]" />
                  <span className="font-sans font-bold text-sm text-white">Up to {selectedVehicle.capacity} Passengers</span>
                </div>

                {/* Glass banner listing highlights */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-4 z-20 flex justify-around flex-wrap gap-2">
                  <div className="flex items-center space-x-2">
                    <Snowflake size={14} className="text-[#38BDF8]" />
                    <span className="text-[11px] font-mono tracking-wider font-semibold uppercase">Dual blower AC</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Tv size={14} className="text-[#38BDF8]" />
                    <span className="text-[11px] font-mono tracking-wider font-semibold uppercase">SMART LCD TV</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Disc size={14} className="text-[#38BDF8]" />
                    <span className="text-[11px] font-mono tracking-wider font-semibold uppercase">Surround Sound</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Horizontal Miniature Switchers */}
            <div className="grid grid-cols-4 gap-3">
              {VEHICLES.map((veh) => (
                <button
                  id={`thumbnail-vehicle-${veh.id}`}
                  key={veh.id}
                  onClick={() => setSelectedVehicle(veh)}
                  className={`relative rounded-xl overflow-hidden aspect-[4/3] border transition-all duration-300 ${
                    selectedVehicle.id === veh.id
                      ? 'border-[#38BDF8] ring-2 ring-[#38BDF8]/20 bg-white/5'
                      : 'border-white/10 hover:border-white/30 hover:opacity-90'
                  }`}
                >
                  <img src={veh.image} alt={veh.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-[#071A35]/40" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Descriptive Content with features highlights */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedVehicle.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div>
                  <span className="text-[#38BDF8] text-xs font-mono tracking-widest font-bold uppercase">
                    {selectedVehicle.type === 'urbania' ? 'Ultra-Luxury Cruiser' : 'Executive Maharaja Series'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold text-white tracking-tight mt-1">
                    {selectedVehicle.name}
                  </h3>
                  <p className="text-white/70 font-sans font-light text-sm sm:text-base leading-relaxed mt-3">
                    {selectedVehicle.description}
                  </p>
                </div>

                {/* Features Checklist */}
                <div>
                  <h4 className="font-mono text-xs text-white/50 tracking-wider uppercase mb-3">Key Inclusions & Comfort features:</h4>
                  <ul className="space-y-2.5">
                    {selectedVehicle.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <span className="p-0.5 rounded-full bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20 mt-1 flex-shrink-0">
                          <Check size={12} />
                        </span>
                        <span className="text-sm font-sans text-white/85">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Luxury Highlights badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {selectedVehicle.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="bg-white/5 border border-white/5 rounded-lg px-2.5 py-1 text-xs font-sans text-white/70 font-semibold"
                    >
                      ✦ {highlight}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* CTA action panels */}
            <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center gap-4">
              <button
                id="showcase-wa-btn"
                onClick={() => handleBookNow(selectedVehicle.name)}
                className="flex items-center justify-center space-x-3 w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white py-4 px-8 rounded-2xl font-bold font-sans tracking-wide text-sm sm:text-base shadow-xl shadow-emerald-500/20 transition-all border border-emerald-400 group"
              >
                <WhatsAppIcon size={18} className="group-hover:scale-110 transition-transform" />
                <span>Book This Vehicle</span>
              </button>
              
              <a
                id="showcase-booking-scroll"
                href="#booking"
                className="text-white/60 hover:text-white text-xs sm:text-sm font-mono tracking-wider hover:underline"
              >
                or ask for group quotation →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

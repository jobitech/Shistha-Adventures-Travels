import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Compass, Sparkles, MessageSquare, CheckCircle, Star, Clock, ArrowUpRight } from 'lucide-react';
import { MAP_REGIONS, DESTINATIONS } from '../data';
import { MapRegion } from '../types';
import indiaMap from '../../assets/india map.png';

export const IndiaMap: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<MapRegion | null>(MAP_REGIONS[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Mountains',
    'Adventure',
    'Spiritual Tours',
    'Beaches',
    'Heritage',
    'Wildlife',
    'Family Vacations'
  ];

  // Helper mapping from categories to region highlight
  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'Mountains' || cat === 'Adventure' || cat === 'Spiritual Tours') {
      const match = MAP_REGIONS.find(r => r.id === 'north');
      if (match) setActiveRegion(match);
    } else if (cat === 'Beaches') {
      const match = MAP_REGIONS.find(r => r.id === 'south');
      if (match) setActiveRegion(match);
    } else if (cat === 'Heritage' || cat === 'Family Vacations') {
      const match = MAP_REGIONS.find(r => r.id === 'west');
      if (match) setActiveRegion(match);
    } else if (cat === 'Wildlife') {
      const match = MAP_REGIONS.find(r => r.id === 'central');
      if (match) setActiveRegion(match);
    }
  };

  // Map each region ID to the actual rich destinations list imported from our package database
  const getPackagesForRegion = (regionId: string) => {
    if (regionId === 'north') {
      return DESTINATIONS.filter(d => ['himachal', 'kashmir', 'uttarakhand', 'kasol'].includes(d.id));
    }
    if (regionId === 'west') {
      return DESTINATIONS.filter(d => ['rajasthan'].includes(d.id));
    }
    if (regionId === 'south') {
      return DESTINATIONS.filter(d => ['goa'].includes(d.id));
    }
    // For central, represent Agra & Golden Triangle or combine Rajasthan/Himachal
    return DESTINATIONS.filter(d => ['rajasthan', 'uttarakhand'].includes(d.id));
  };

  const handleInquirePackage = (packageName: string) => {
    const text = encodeURIComponent(
      `Hello Shistha Adventures & Travels,\n\nI am interested in booking your luxury group package: "${packageName}". Please send customizable itineraries, fleet options (Urbania/Tempo Traveller), and cost details.`
    );
    window.open(`https://wa.me/919625333109?text=${text}`, '_blank');
  };

  const currentPackages = activeRegion ? getPackagesForRegion(activeRegion.id) : [];

  return (
    <section
      id="explore"
      className="py-24 bg-[#051428] relative overflow-hidden text-white border-b border-white/5"
    >
      {/* Brand Identity Elements */}
      <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-[#38BDF8]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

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
              Interactive Regional Explorer
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mt-4">
            Interactive Tour Map Planner
          </h2>
          <p className="text-white/60 font-sans font-light mt-4 text-base sm:text-lg">
            Tap a dynamic regional pin on the map of India below to list available group travel packages, scenery, and road trips.
          </p>
        </div>

        {/* Category Pill Line Slider */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              id={`category-pill-${cat.toLowerCase().replace(' ', '-')}`}
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`py-2 px-4 rounded-xl font-sans font-semibold text-xs tracking-wide transition-all ${
                selectedCategory === cat
                  ? 'bg-[#38BDF8] text-[#071A35] shadow-lg shadow-[#38BDF8]/20 font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT: Customized Interactive Topographical India Map */}
          <div 
            className="lg:col-span-5 bg-slate-900/40 border border-white/10 rounded-3xl p-4 sm:p-8 flex flex-col items-center justify-center relative min-h-[320px] sm:min-h-[450px] lg:min-h-[520px] shadow-2xl overflow-hidden group/maptilt cursor-crosshair"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - rect.left) / rect.width - 0.5;
              const y = (e.clientY - rect.top) / rect.height - 0.5;
              e.currentTarget.style.transform = `perspective(1000px) rotateY(${x * 16}deg) rotateX(${y * -16}deg) scale3d(1.02, 1.02, 1.02)`;
              
              // Slightly push high density pins in reverse relative space
              const compass = e.currentTarget.querySelector('.animate-spin-slow') as HTMLElement;
              if (compass) {
                compass.style.transform = `translateZ(20px) translate(${x * -8}px, ${y * -8}px)`;
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)';
              const compass = e.currentTarget.querySelector('.animate-spin-slow') as HTMLElement;
              if (compass) {
                compass.style.transform = 'translateZ(0px) translate(0px, 0px)';
              }
            }}
            style={{
              transformStyle: 'preserve-3d',
              transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)'
            }}
          >
            
            {/* Elegant Map Visual layer from Shistha Assets with custom blend mode */}
            <div className="absolute inset-0 z-0 opacity-40 mix-blend-lighten overflow-hidden transition-all duration-700 group-hover/maptilt:opacity-60">
              <img
                src={indiaMap}
                alt="Detailed Indian Travel Subcontinent Map"
                className="w-full h-full object-cover select-none scale-110 filter hue-rotate-15 saturate-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#051428] via-transparent to-[#051428]/80" />
            </div>

            {/* Compass Guide Info */}
            <div className="absolute top-4 left-6 z-10 flex items-center space-x-1.5 bg-[#071A35]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              <Compass size={14} className="text-[#38BDF8] animate-spin-slow" />
              <span className="text-[10px] font-mono tracking-widest text-[#38BDF8] uppercase font-bold">Select travel destination pins</span>
            </div>

            {/* Schematic Vector Overlay to emphasize route geometry */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-20 text-[#38BDF8]"
              fill="none"
            >
              {/* Route connecting lines for high premium look */}
              <motion.path
                d="M 45 22 L 35 48 L 47 72 L 53 54 Z"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeDasharray="2 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </svg>

            {/* Active Hotspot Pins (aligned with precise spots on background image) */}
            {MAP_REGIONS.map((region) => {
              const isActive = activeRegion?.id === region.id;
              
              // Custom map points aligned perfectly on the topography graphics image
              let positionStyles = { left: '30%', top: '22%' };
              if (region.id === 'north') {
                positionStyles = { left: '46%', top: '21%' };
              } else if (region.id === 'west') {
                positionStyles = { left: '34%', top: '42%' };
              } else if (region.id === 'south') {
                positionStyles = { left: '41%', top: '78%' };
              } else if (region.id === 'central') {
                positionStyles = { left: '52%', top: '51%' };
              }

              return (
                <button
                  id={`map-pin-btn-${region.id}`}
                  key={region.id}
                  onClick={() => setActiveRegion(region)}
                  className="absolute z-30 group/pin cursor-pointer transition-transform duration-300 active:scale-95 hover:z-40"
                  style={positionStyles}
                >
                  <span className="relative flex h-10 w-10 items-center justify-center">
                    {/* Ring ripple scale animation for current active pin */}
                    <span className={`absolute inline-flex h-full w-full rounded-full bg-[#38BDF8]/40 ${
                      isActive ? 'animate-ping opacity-90' : 'scale-70 opacity-0 group-hover/pin:opacity-50 group-hover/pin:scale-100 transition-all duration-300'
                    }`} />
                    
                    {/* Glowing outer drop shadow */}
                    <span className={`absolute h-6 w-6 rounded-full blur-[4px] opacity-75 ${
                      isActive ? 'bg-[#38BDF8]/80' : 'bg-[#38BDF8]/10'
                    }`} />
                    
                    {/* Interactive Pin base */}
                    <span className={`relative inline-flex rounded-full h-6 w-6 items-center justify-center shadow-xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-[#38BDF8] text-[#071A35] scale-110 border border-white' 
                        : 'bg-slate-900 border-2 border-[#38BDF8]/40 text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#071A35] hover:scale-110'
                    }`}>
                      <MapPin size={12} className={isActive ? 'animate-bounce' : ''} />
                    </span>
                  </span>
                  
                  {/* Floating labels aligned dynamically */}
                  <span className={`absolute left-1/2 -translate-x-1/2 -top-8 px-2.5 py-1 rounded-md text-[9px] font-mono tracking-wide font-bold uppercase transition-all duration-300 pointer-events-none whitespace-nowrap ${
                    isActive 
                      ? 'bg-[#38BDF8] text-[#071A35] border border-white/20 opacity-100 translate-y-0 shadow-lg' 
                      : 'bg-[#071A35]/95 text-white/80 border border-white/10 opacity-70 group-hover/pin:opacity-100 group-hover/pin:-translate-y-1'
                  }`}>
                    {region.id === 'north' ? 'North Himalayas' : region.id === 'west' ? 'Rajasthan Desert' : region.id === 'south' ? 'South Beaches' : 'Golden Triangle'}
                  </span>
                </button>
              );
            })}

            {/* Custom Interactive Hint in base */}
            <div className="absolute bottom-4 text-center z-10 w-full px-4 pointer-events-none">
              <span className="text-[10px] sm:text-xs text-white/50 font-sans font-light italic">
                Active Region: <strong className="text-[#38BDF8] font-bold">{activeRegion?.name}</strong>
              </span>
            </div>
          </div>

          {/* RIGHT: Selected Hotspot Details with Images & Packages */}
          <div className="lg:col-span-7 h-full flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {activeRegion ? (
                <motion.div
                  id={`region-detail-display-box-${activeRegion.id}`}
                  key={activeRegion.id}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-900/30 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative h-full flex flex-col justify-between"
                >
                  <div>
                    {/* Label */}
                    <div className="flex items-center justify-between">
                      <span className="text-[#38BDF8] text-xs font-mono tracking-[0.2em] font-bold uppercase bg-[#38BDF8]/10 py-1 px-3 rounded-md border border-[#38BDF8]/20">
                        {activeRegion.category}
                      </span>
                      <span className="text-[11px] font-mono text-white/40">
                        ({currentPackages.length} active group packages)
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-3">
                      {activeRegion.name}
                    </h3>
                    <p className="text-white/70 font-sans font-light mt-2 leading-relaxed text-sm sm:text-base">
                      {activeRegion.description}
                    </p>

                    {/* Integrated Package Slide Section (The core requested feature: Shows place image & details) */}
                    <div className="mt-6 space-y-4">
                      <h4 className="text-xs font-mono tracking-wider text-[#38BDF8]/80 uppercase font-semibold flex items-center space-x-1">
                        <Sparkles size={11} className="animate-pulse" />
                        <span>Featured Curated Travel Packages:</span>
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentPackages.map((pkg) => (
                          <motion.div
                            whileHover={{ y: -3, borderOffset: 1 }}
                            key={pkg.id}
                            className="bg-slate-950/75 border border-white/5 rounded-2xl overflow-hidden shadow-md flex flex-col justify-between transition-all duration-300 hover:border-[#38BDF8]/40 hover:shadow-lg hover:shadow-[#38BDF8]/5 group/card"
                          >
                            <div>
                              {/* Package Image section */}
                              <div className="h-32 w-full relative overflow-hidden bg-slate-900">
                                <img
                                  src={pkg.image}
                                  alt={pkg.name}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                
                                {/* Absolute tags inside image */}
                                <div className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-md text-[10px] font-mono font-bold text-white px-2 py-0.5 rounded border border-white/10 flex items-center space-x-1">
                                  <Star size={10} className="text-amber-400 fill-amber-400" />
                                  <span>{pkg.rating}</span>
                                </div>

                                <div className="absolute bottom-2 left-3 text-white">
                                  <span className="text-[9px] font-mono tracking-wider uppercase bg-[#38BDF8] text-[#071A35] px-1.5 py-0.5 rounded font-bold">
                                    {pkg.state}
                                  </span>
                                </div>
                              </div>

                              {/* Card Content details */}
                              <div className="p-4 space-y-2">
                                <div className="flex items-center space-x-1.5 text-white/50 text-[10px] font-mono">
                                  <Clock size={11} className="text-[#38BDF8]" />
                                  <span>{pkg.duration}</span>
                                </div>

                                <h5 className="font-display font-semibold text-sm sm:text-base text-white tracking-tight group-hover/card:text-[#38BDF8] transition-colors line-clamp-1">
                                  {pkg.name}
                                </h5>

                                <ul className="space-y-1 mt-2">
                                  {pkg.highlights.slice(0, 2).map((hl, index) => (
                                    <li key={index} className="flex items-center text-[11px] text-white/60 space-x-1 leading-tight font-sans">
                                      <span className="text-[#38BDF8] shrink-0 font-bold">•</span>
                                      <span className="truncate">{hl}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Card Footer CTA */}
                            <div className="p-3 bg-white/[0.02] border-t border-white/5 flex items-center justify-between">
                              <span className="text-[10px] font-mono text-white/40">Best: {pkg.bestSeason.split('/')[0]}</span>
                              <button
                                onClick={() => handleInquirePackage(pkg.name)}
                                className="text-xs font-semibold text-[#38BDF8] hover:text-white flex items-center space-x-1 group/btn transition-colors"
                              >
                                <span>Get Quote</span>
                                <ArrowUpRight size={12} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Route Inquiry Footer of Region Detail Display Box */}
                  <div className="pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                      <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Recommended Vehicles</span>
                      <span className="text-xs font-sans text-[#38BDF8] font-bold">Force Urbania (17-Seater) & Premium Tempo Traveller</span>
                    </div>
                    <button
                      id={`inquire-region-${activeRegion.id}`}
                      onClick={() => handleInquirePackage(activeRegion.name + " Region Custom Loop")}
                      className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 active:scale-95 transition-all text-[#071B1E] font-bold font-sans py-3 px-6 rounded-xl text-xs sm:text-sm shadow-lg shadow-emerald-500/20 cursor-pointer"
                    >
                      <MessageSquare fill="currentColor" size={15} />
                      <span>Customized Itinerary Guide</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-slate-900/40 border border-white/10 rounded-3xl p-10 text-center flex flex-col items-center justify-center min-h-[400px]">
                  <Compass size={40} className="text-white/20 animate-spin-slow mb-4" />
                  <p className="text-white/55 font-sans font-light text-base">Select a region hotspot pointer to reveal premium transport plans.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

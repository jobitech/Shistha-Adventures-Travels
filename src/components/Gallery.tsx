import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Eye } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'vehicle' | 'mountain' | 'camping' | 'group'>('all');

  const categories = [
    { label: 'All Photos', value: 'all' },
    { label: 'Our Vehicles', value: 'vehicle' },
    { label: 'Mountain Peaks', value: 'mountain' },
    { label: 'Camping Sites', value: 'camping' },
    { label: 'Happy Guests', value: 'group' },
  ];

  const filteredItems = filter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="gallery"
      className="py-24 bg-[#071A35] relative overflow-hidden text-white"
    >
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
              The Adventure Chronicle
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mt-4">
            Captured Road Trip Moments
          </h2>
          <p className="text-white/60 font-sans font-light mt-4 text-base sm:text-lg">
            Real snaps from our luxury cruisers, high-altitude camps, and group excursions across the absolute best scenic spots in the subcontinent.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              id={`gallery-filter-${cat.value}`}
              key={cat.value}
              onClick={() => setFilter(cat.value as any)}
              className={`py-2 px-5 rounded-full font-sans font-semibold text-xs tracking-wider uppercase transition-all ${
                filter === cat.value
                  ? 'bg-[#38BDF8] text-[#071A35] shadow-lg shadow-[#38BDF8]/20'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Pinterest style Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                id={`gallery-item-${item.id}`}
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="break-inside-avoid relative rounded-2xl overflow-hidden group shadow-md border border-white/5 cursor-pointer bg-white/5"
              >
                {/* Photo overlay on hover */}
                <div className="absolute inset-0 bg-[#071A35]/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center z-10 p-4">
                  <div className="p-3 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/30 mb-2">
                    <Eye className="text-[#38BDF8]" size={18} />
                  </div>
                  <h4 className="text-sm font-sans font-bold text-white text-center leading-snug">
                    {item.title}
                  </h4>
                  <span className="text-[9px] font-mono tracking-widest text-[#38BDF8] uppercase mt-1">
                    {item.category} Category
                  </span>
                </div>

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

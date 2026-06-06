import React from 'react';
import { motion } from 'motion/react';
import { Star, Clock, Calendar, MessageSquare, MapPin } from 'lucide-react';
import { DESTINATIONS } from '../data';
import { getDestinationWhatsAppURL } from '../utils';

export const Destinations: React.FC = () => {
  const handleInquiry = (name: string, state: string, duration: string) => {
    window.open(getDestinationWhatsAppURL(name, state, duration), '_blank');
  };

  return (
    <section
      id="destinations"
      className="py-24 bg-[#071A35] relative overflow-hidden text-white"
    >
      {/* Background Orbits */}
      <div className="absolute top-[30%] right-[-15%] w-[550px] h-[550px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[550px] h-[550px] bg-blue-505/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="text-[#38BDF8] text-xs font-mono tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase">
              Curated Indian Inclusions
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mt-4">
            Breathtaking Destinations We Cover
          </h2>
          <p className="text-white/60 font-sans font-light mt-4 text-base sm:text-lg">
            From misty high-altitude mountain lakes in Himachal & Kashmir to sun-kissed beaches in Goa and royal fort ruins in Rajasthan. Plan your customizable road journey with us.
          </p>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest, idx) => (
            <motion.div
              id={`destination-card-${dest.id}`}
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 hover:border-[#38BDF8]/30 transition-all duration-300 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between group"
            >
              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                {/* Rating Badge */}
                <div className="absolute top-4 left-4 bg-[#071A35]/85 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1 flex items-center space-x-1.5 z-20 font-sans text-xs font-bold">
                  <Star fill="#EAB308" className="text-yellow-500" size={14} />
                  <span>{dest.rating.toFixed(1)}</span>
                </div>

                {/* State Tag */}
                <div className="absolute top-4 right-4 bg-[#38BDF8] text-[#071A35] font-sans text-[10px] tracking-wider uppercase font-extrabold rounded-lg px-2.5 py-1 z-20">
                  {dest.state}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#071A35]/85 via-transparent to-transparent z-10" />
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Bottom Overlay Info Title */}
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <span className="flex items-center space-x-1 text-white/70 font-sans text-xs mb-1">
                    <MapPin size={12} className="text-[#38BDF8]" />
                    <span>Inbound Road Route</span>
                  </span>
                  <h3 className="text-xl sm:text-2xl font-sans font-bold text-white tracking-tight leading-snug">
                    {dest.name}
                  </h3>
                </div>
              </div>

              {/* Package Meta Info */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Duration & Best Season details */}
                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/5">
                    <div className="flex items-center space-x-2">
                      <Clock size={15} className="text-[#38BDF8] flex-shrink-0" />
                      <div>
                        <span className="text-[10px] font-mono text-white/55 uppercase block">Duration</span>
                        <span className="text-xs sm:text-sm font-sans font-semibold text-white/90">{dest.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar size={15} className="text-[#38BDF8] flex-shrink-0" />
                      <div>
                        <span className="text-[10px] font-mono text-white/55 uppercase block">Best Season</span>
                        <span className="text-xs sm:text-sm font-sans font-semibold text-white/90 truncate max-w-[120px] inline-block">{dest.bestSeason}</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights checklist */}
                  <div>
                    <span className="text-[10px] font-mono tracking-wider text-white/40 uppercase block mb-2 font-bold">Planned Tour Highlights:</span>
                    <ul className="space-y-1.5">
                      {dest.highlights.map((hlt, i) => (
                        <li key={i} className="flex items-center space-x-2 text-xs sm:text-sm text-white/80 font-sans">
                          <span className="text-[#38BDF8] font-bold select-none">•</span>
                          <span>{hlt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Direct Action */}
                <div className="pt-6 mt-6 border-t border-white/5">
                  <button
                    id={`dest-inquire-${dest.id}`}
                    onClick={() => handleInquiry(dest.name, dest.state, dest.duration)}
                    className="flex items-center justify-center space-x-2.5 w-full bg-white/5 hover:bg-[#38BDF8] hover:text-[#071A35] text-white py-3 px-5 rounded-2xl text-xs sm:text-sm font-semibold font-sans tracking-wide border border-white/10 hover:border-transparent transition-all"
                  >
                    <MessageSquare size={15} />
                    <span>Inquire Best Rates</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

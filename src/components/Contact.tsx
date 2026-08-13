import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Compass } from 'lucide-react';
import { getGenericWhatsAppURL } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';
import { PRIMARY_CALL_NUMBER, SECONDARY_CALL_NUMBER } from '../utils';

export const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-24 bg-[#051428] relative overflow-hidden text-white border-t border-white/5"
    >
      {/* Decorative gradients */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-sky-505/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-slate-900/80 via-[#071A35]/50 to-slate-900/80 border border-white/10 rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden">
          
          {/* Subtle overlay watermark */}
          <div className="absolute -right-16 -top-16 opacity-[0.02] text-white pointer-events-none select-none">
            <Compass size={320} className="animate-spin-slow" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT: Branding Details */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-[#38BDF8] text-xs font-mono tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase">
                  Corporate HQ Connect
                </span>
                <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-white mt-4">
                  Shistha Adventures & Travels
                </h2>
                <p className="text-white/60 font-sans font-light text-sm sm:text-base leading-relaxed mt-3">
                  24/7 call support for Cars & Cabs, Tempo Traveller rentals, Bhutan tours, and Nepal tours.
                </p>
              </div>

              {/* Direct Info List */}
              <div className="space-y-4 pt-2">
                <a
                  id="contact-details-phone"
                  href={`tel:+${PRIMARY_CALL_NUMBER}`}
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-[#38BDF8]/30 transition-all group"
                >
                  <span className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-[#38BDF8] group-hover:text-[#071A35] transition-colors">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="text-[10px] font-mono text-white/40 block uppercase">Call Operations</span>
                    <span className="font-sans font-bold text-white text-base sm:text-lg">+91 96253 33109</span>
                  </div>
                </a>

                <a
                  id="contact-details-phone-2"
                  href={`tel:+${SECONDARY_CALL_NUMBER}`}
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-[#38BDF8]/30 transition-all group"
                >
                  <span className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-[#38BDF8] group-hover:text-[#071A35] transition-colors">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="text-[10px] font-mono text-white/40 block uppercase">Call Operations</span>
                    <span className="font-sans font-bold text-white text-base sm:text-lg">+91 95995 81651</span>
                  </div>
                </a>

                <a
                  id="contact-details-email"
                  href="mailto:shisthaadventuretravels90@gmail.com"
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-[#38BDF8]/30 transition-all group"
                >
                  <span className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-[#38BDF8] group-hover:text-[#071A35] transition-colors">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="text-[10px] font-mono text-white/40 block uppercase">Email Support</span>
                    <span className="font-sans font-semibold text-white/95 text-sm sm:text-base break-all">shisthaadventuretravels90@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                  <span className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="text-[10px] font-mono text-white/40 block uppercase">Permit Zone</span>
                    <span className="font-sans font-semibold text-white/80 text-sm">Pan-India Services (HQ New Delhi, NCR)</span>
                  </div>
                </div>
              </div>

              {/* Instant Call / WhatsApp Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <a
                  id="contact-cta-call"
                  href={`tel:+${PRIMARY_CALL_NUMBER}`}
                  className="flex items-center justify-center space-x-2.5 w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white font-semibold font-sans py-3.5 px-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all text-sm"
                >
                  <Phone size={16} />
                  <span>Call Now</span>
                </a>
                <a
                  id="contact-cta-call-secondary"
                  href={`tel:+${SECONDARY_CALL_NUMBER}`}
                  className="flex items-center justify-center space-x-2.5 w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white font-semibold font-sans py-3.5 px-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all text-sm"
                >
                  <Phone size={16} />
                  <span>Call +91 95995 81651</span>
                </a>
                <a
                  id="contact-cta-wa"
                  href={getGenericWhatsAppURL()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-2.5 w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-bold font-sans py-3.5 px-6 rounded-2xl shadow-lg shadow-emerald-500/15 transition-all text-sm border border-emerald-400"
                >
                  <WhatsAppIcon size={16} className="text-white" />
                  <span>WhatsApp Now</span>
                </a>
              </div>
            </div>

            {/* RIGHT: Embedded travel-themed illustration (gorgeous SVG landscape graphic) */}
            <div className="lg:col-span-6 flex items-center justify-center relative select-none pointer-events-none">
              
              {/* Outer decorative ring */}
              <div className="absolute inset-0 border border-white/5 rounded-full animate-pulse pointer-events-none" />

              {/* Custom SVG landscape illustration representation */}
              <svg
                viewBox="0 0 400 400"
                className="w-full max-w-[320px] aspect-square text-[#38BDF8]"
                fill="none"
              >
                {/* Snowy mountain range background */}
                <path d="M50 300 L150 150 L220 250 L320 120 L380 300 Z" fill="rgba(56,189,248,0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
                
                {/* Secondary peak forest line */}
                <path d="M20 300 L90 200 L180 300 L250 220 L350 300 Z" fill="rgba(56,189,248,0.01)" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                
                {/* Sun rising overlay */}
                <circle cx="280" cy="150" r="30" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.3)" strokeWidth="1" className="animate-pulse" />
                
                {/* Winding mountain road path coming forward */}
                <path
                  d="M180 230 C200 280, 100 320, 200 380"
                  stroke="rgba(56,189,248,0.5)"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
                
                {/* Compass coordinate circle markings */}
                <circle cx="200" cy="200" r="140" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="3 6" />
                <circle cx="200" cy="200" r="170" stroke="rgba(255,255,255,0.03)" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

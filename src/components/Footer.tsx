import React from 'react';
import { Mail, Phone, Compass, ArrowUp, Send } from 'lucide-react';
import { getGenericWhatsAppURL, PRIMARY_CALL_NUMBER, SECONDARY_CALL_NUMBER } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';
import logo from '../../assets/logo.jpg';

export const Footer: React.FC = () => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuLinks = [
    { label: 'Home', target: '#home' },
    { label: 'Services', target: '#services' },
    { label: 'Vehicles', target: '#vehicles' },
    { label: 'Packages', target: '#destinations' },
    { label: 'About', target: '#why-us' },
    { label: 'Contact', target: '#contact' },
  ];

  const handleScrollToSegment = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="site-footer"
      className="bg-[#041020] border-t border-white/5 py-16 text-white text-sans relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/5 items-start">
          
          {/* Logo & Slogan Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3 mb-2">
              <img 
                src={logo} 
                alt="Shistha Adventures & Travels Logo" 
                className="h-16 w-16 object-contain rounded-full border border-white/20 bg-slate-950/50 p-1"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="text-xl font-display font-bold tracking-tight text-white">
                  SHISTHA
                </span>
                <span className="text-[10px] font-mono tracking-[0.2em] text-[#38BDF8] uppercase font-semibold">
                  ADVENTURES & TRAVELS
                </span>
              </div>
            </div>
            <p className="text-white/55 text-xs sm:text-sm font-light max-w-sm leading-relaxed">
              Cars & Cabs, Tempo Traveller rentals, and Force Urbania tours across India, Nepal, and Bhutan.
            </p>
            
            {/* Tagline */}
            <div className="flex items-center space-x-2 text-[#38BDF8] font-mono text-xs uppercase tracking-widest font-semibold pt-1">
              <Compass size={14} className="animate-spin-slow" />
              <span>Cars. Cabs. Tours.</span>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#38BDF8]">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-2">
              {menuLinks.map((link) => (
                <a
                  id={`footer-link-${link.label.toLowerCase()}`}
                  key={link.label}
                  href={link.target}
                  onClick={(e) => handleScrollToSegment(e, link.target)}
                  className="text-white/60 hover:text-white text-xs sm:text-sm transition-colors py-1 block"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#38BDF8]">Contact Support</h4>
            <ul className="space-y-3 font-sans text-xs sm:text-sm text-white/70">
              <li className="flex items-center space-x-3">
                <Phone size={14} className="text-[#38BDF8] flex-shrink-0" />
                <a href={`tel:+${PRIMARY_CALL_NUMBER}`} className="hover:text-white transition-colors font-mono">
                  +91 96253 33109
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={14} className="text-[#38BDF8] flex-shrink-0" />
                <a href={`tel:+${SECONDARY_CALL_NUMBER}`} className="hover:text-white transition-colors font-mono">
                  +91 95995 81651
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={14} className="text-[#38BDF8] flex-shrink-0" />
                <a href="mailto:shisthaadventuretravels90@gmail.com" className="hover:text-white transition-colors break-all">
                  shisthaadventuretravels90@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <WhatsAppIcon size={14} className="text-emerald-400 flex-shrink-0" />
                <a href={getGenericWhatsAppURL()} className="text-emerald-400 hover:underline">
                  Quick WhatsApp Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright block */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] sm:text-xs font-sans text-white/40 text-center sm:text-left">
            © 2026 Shistha Adventures & Travels. All Rights Reserved. All bookings and routing contracts are finalized directly via official WhatsApp.
          </p>

          {/* Back to top clicker button */}
          <button
            id="back-to-top-button"
            onClick={handleScrollTop}
            className="flex items-center space-x-1 text-white/50 hover:text-white text-xs font-mono tracking-widest transition-colors py-1.5 px-3 rounded-lg bg-white/5 border border-white/5 cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
};

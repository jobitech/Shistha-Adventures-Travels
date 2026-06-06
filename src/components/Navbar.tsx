import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getGenericWhatsAppURL } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';
import logo from '../../assets/logo.jpg';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', target: '#home' },
    { label: 'Services', target: '#services' },
    { label: 'Fleet', target: '#vehicles' },
    { label: 'Pricing', target: '#pricing' },
    { label: 'Destinations', target: '#destinations' },
    { label: 'Why Us', target: '#why-us' },
    { label: 'Explore', target: '#explore' },
    { label: 'Gallery', target: '#gallery' },
    { label: 'Book Now', target: '#booking' },
  ];

  const handleScrollToSegment = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#071A35]/90 border-b border-white/10 shadow-2xl backdrop-blur-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand Brand Identity */}
          <div className="flex items-center space-x-3">
            <a
              id="brand-logo"
              href="#home"
              onClick={(e) => handleScrollToSegment(e, '#home')}
              className="flex items-center space-x-3 select-none group"
            >
              <img 
                src={logo} 
                alt="Shistha Adventures & Travels Logo" 
                className="h-12 w-12 object-contain rounded-full border border-white/20 bg-slate-900/40 p-1 hover:border-[#38BDF8]/50 hover:scale-105 transition-all duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-display font-bold tracking-tight text-white">
                  SHISTHA
                </span>
                <span className="text-[9px] font-mono tracking-[0.15em] text-[#38BDF8] uppercase font-semibold">
                  ADVENTURES & TRAVELS
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-2.5 xl:space-x-5">
            {menuItems.map((item) => (
              <a
                id={`nav-link-${item.label.toLowerCase().replace(' ', '-')}`}
                key={item.label}
                href={item.target}
                onClick={(e) => handleScrollToSegment(e, item.target)}
                className="text-white/85 hover:text-[#38BDF8] font-sans font-medium text-xs xl:text-sm tracking-wide transition-colors relative group py-2"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#38BDF8] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Premium Contact Actions */}
          <div className="hidden sm:flex items-center space-x-2 xl:space-x-4">
            <a
              id="contact-nav-phone"
              href="tel:+919625333109"
              className="hidden xl:flex items-center space-x-2 text-white/90 hover:text-[#38BDF8] transition-colors py-1.5 px-3.5 rounded-full bg-white/5 border border-white/10 hover:border-[#38BDF8]/50 text-xs font-mono font-medium"
            >
              <Phone size={13} className="text-[#38BDF8]" />
              <span>+91 96253 33109</span>
            </a>
            <a
              id="contact-nav-whatsapp"
              href={getGenericWhatsAppURL()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white py-1.5 px-3.5 xl:py-2 xl:px-5 rounded-full font-semibold font-sans text-xs xl:text-sm tracking-wide shadow-lg shadow-emerald-500/20 transition-all border border-emerald-400"
            >
              <WhatsAppIcon size={14} className="text-white" />
              <span>Chat Now</span>
            </a>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex lg:hidden items-center space-x-3">
            {/* Quick click phone on small mobile */}
            <a
              id="mobile-phone-quick"
              href="tel:+919625333109"
              className="sm:hidden p-2 rounded-full bg-white/5 border border-white/10 text-white hover:text-[#38BDF8] transition-colors"
            >
              <Phone size={18} />
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 text-white/90 hover:text-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40"
              aria-label="Toggle navigation drawer"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation with Motion */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#071A35] border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {menuItems.map((item) => (
                <a
                  id={`mobile-nav-link-${item.label.toLowerCase().replace(' ', '-')}`}
                  key={item.label}
                  href={item.target}
                  onClick={(e) => handleScrollToSegment(e, item.target)}
                  className="block text-white/80 hover:text-[#38BDF8] font-sans font-medium text-base py-3 px-4 rounded-xl hover:bg-white/5 transition-all"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10 flex flex-col space-y-3 px-4">
                <a
                  id="mobile-call-link"
                  href="tel:+919625333109"
                  className="flex items-center justify-center space-x-2 text-white/90 py-3 border border-white/10 bg-white/5 rounded-full text-base font-medium font-sans"
                >
                  <Phone size={16} className="text-[#38BDF8]" />
                  <span>Call +91 96253 33109</span>
                </a>
                <a
                  id="mobile-wa-link"
                  href={getGenericWhatsAppURL()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-full font-semibold text-base shadow-lg shadow-emerald-500/20"
                >
                  <WhatsAppIcon size={18} className="text-white" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

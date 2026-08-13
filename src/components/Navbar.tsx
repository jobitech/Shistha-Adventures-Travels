import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getGenericWhatsAppURL, PRIMARY_CALL_NUMBER, SECONDARY_CALL_NUMBER } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';
import logo from '../../assets/logo.jpg';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookNowOpen, setIsBookNowOpen] = useState(false);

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
    setIsBookNowOpen(false);
  };

  const toggleBookNow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookNowOpen((prev) => !prev);
  };

  return (
    <nav
      id="main-navbar"
      className="fixed top-0 left-0 w-full z-50 pt-3 sm:pt-4 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`rounded-3xl border backdrop-blur-xl transition-all duration-300 ${
            isScrolled
              ? 'bg-[#071A35]/95 border-white/10 shadow-2xl shadow-black/20'
              : 'bg-[#071A35]/75 border-white/10 shadow-xl shadow-black/10'
          }`}
        >
          <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3">
            <div className="flex items-center gap-8 min-w-0 flex-1">
              {/* Logo Brand Brand Identity */}
              <div className="flex items-center min-w-0 shrink-0">
                <a
                  id="brand-logo"
                  href="#home"
                  onClick={(e) => handleScrollToSegment(e, '#home')}
                  className="flex items-center space-x-3 select-none group min-w-0"
                >
                  <img
                    src={logo}
                    alt="Shistha Adventures & Travels Logo"
                    className="h-10 w-10 sm:h-11 sm:w-11 object-contain rounded-full border border-white/20 bg-slate-900/40 p-1 group-hover:border-[#38BDF8]/50 group-hover:scale-105 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col leading-tight min-w-0">
                    <span className="text-base sm:text-lg font-display font-bold tracking-tight text-white truncate">
                      SHISTHA
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.18em] text-[#38BDF8] uppercase font-semibold truncate">
                      ADVENTURES & TRAVELS
                    </span>
                  </div>
                </a>
              </div>

              {/* Desktop Navigation Links */}
              <div className="hidden xl:flex flex-1 items-center justify-center min-w-0 px-2">
                <div className="flex items-center flex-wrap justify-center gap-x-4 gap-y-2">
                  {menuItems.map((item) =>
                    item.label === 'Book Now' ? (
                      <button
                        id="nav-link-book-now"
                        key={item.label}
                        type="button"
                        onClick={toggleBookNow}
                        className="text-white/82 hover:text-[#38BDF8] font-sans font-semibold text-sm tracking-wide transition-colors relative group py-2 px-1 flex items-center gap-1"
                        aria-expanded={isBookNowOpen}
                        aria-controls="navbar-booknow-panel"
                      >
                        <Phone size={14} />
                        <span>{item.label}</span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#38BDF8] transition-all duration-300 group-hover:w-full" />
                      </button>
                    ) : (
                      <a
                        id={`nav-link-${item.label.toLowerCase().replace(' ', '-')}`}
                        key={item.label}
                        href={item.target}
                        onClick={(e) => handleScrollToSegment(e, item.target)}
                        className="text-white/82 hover:text-[#38BDF8] font-sans font-medium text-sm tracking-wide transition-colors relative group py-2 px-1"
                      >
                        {item.label}
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#38BDF8] transition-all duration-300 group-hover:w-full" />
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Desktop call actions */}
            <div className="hidden lg:flex items-center gap-2 shrink-0 flex-wrap justify-end">
              <a
                id="contact-nav-whatsapp"
                href={getGenericWhatsAppURL()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white py-2 px-4 sm:px-5 rounded-full font-semibold font-sans text-xs xl:text-sm tracking-wide shadow-lg shadow-emerald-500/20 transition-all border border-emerald-400"
              >
                <WhatsAppIcon size={14} className="text-white" />
                <span>Chat Now</span>
              </a>
            </div>

            {/* Mobile Hamburguer Toggle */}
            <div className="flex lg:hidden items-center space-x-2 shrink-0">
              <button
                id="mobile-book-now-toggle"
                type="button"
                onClick={() => setIsBookNowOpen((prev) => !prev)}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-full bg-emerald-500 text-white border border-emerald-400 text-xs font-semibold"
                aria-expanded={isBookNowOpen}
                aria-controls="mobile-booknow-panel"
              >
                <Phone size={14} />
                <span>Book Now</span>
              </button>
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 rounded-full bg-white/5 text-white/90 hover:text-[#38BDF8] hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/40 transition-colors"
                aria-label="Toggle navigation drawer"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isBookNowOpen && (
          <motion.div
            id="navbar-booknow-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-[calc(100%+0.75rem)] w-[min(100%-2rem,28rem)] z-50"
          >
            <div className="rounded-2xl border border-white/10 bg-[#071A35]/95 shadow-2xl backdrop-blur-xl p-4">
              <div className="mb-3">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8]">Call Now</p>
                <p className="text-white/60 text-xs mt-1">Choose one of the two numbers below.</p>
              </div>
              <div className="space-y-2">
                <a
                  href={`tel:+${PRIMARY_CALL_NUMBER}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white hover:border-[#38BDF8]/40 hover:bg-white/10 transition-all"
                >
                  <span className="flex items-center gap-2 font-semibold"><Phone size={14} className="text-[#38BDF8]" /> +91 96253 33109</span>
                  <span className="text-xs text-[#38BDF8] uppercase tracking-wider">Tap to call</span>
                </a>
                <a
                  href={`tel:+${SECONDARY_CALL_NUMBER}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white hover:border-[#38BDF8]/40 hover:bg-white/10 transition-all"
                >
                  <span className="flex items-center gap-2 font-semibold"><Phone size={14} className="text-[#38BDF8]" /> +91 95995 81651</span>
                  <span className="text-xs text-[#38BDF8] uppercase tracking-wider">Tap to call</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation with Motion */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="mx-4 mt-3 mb-2 rounded-3xl bg-[#071A35] border border-white/10 shadow-2xl overflow-hidden">
              <div className="px-4 pt-3 pb-5 space-y-2">
              {menuItems.map((item) =>
                item.label === 'Book Now' ? (
                  <button
                    id="mobile-nav-link-book-now"
                    key={item.label}
                    type="button"
                    onClick={() => setIsBookNowOpen((prev) => !prev)}
                    className="w-full block text-left text-white/80 hover:text-[#38BDF8] font-sans font-medium text-base py-3 px-4 rounded-xl hover:bg-white/5 transition-all"
                    aria-expanded={isBookNowOpen}
                    aria-controls="mobile-booknow-panel"
                  >
                    Book Now
                  </button>
                ) : (
                  <a
                    id={`mobile-nav-link-${item.label.toLowerCase().replace(' ', '-')}`}
                    key={item.label}
                    href={item.target}
                    onClick={(e) => handleScrollToSegment(e, item.target)}
                    className="block text-white/80 hover:text-[#38BDF8] font-sans font-medium text-base py-3 px-4 rounded-xl hover:bg-white/5 transition-all"
                  >
                    {item.label}
                  </a>
                )
              )}
              <AnimatePresence>
                {isBookNowOpen && (
                  <motion.div
                    id="mobile-booknow-panel"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-2 border-t border-white/10 flex flex-col space-y-2 px-1">
                      <a
                        href={`tel:+${PRIMARY_CALL_NUMBER}`}
                        className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white"
                      >
                        <span className="flex items-center gap-2"><Phone size={14} className="text-[#38BDF8]" /> +91 96253 33109</span>
                        <span className="text-xs text-[#38BDF8] uppercase tracking-wider">Call</span>
                      </a>
                      <a
                        href={`tel:+${SECONDARY_CALL_NUMBER}`}
                        className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white"
                      >
                        <span className="flex items-center gap-2"><Phone size={14} className="text-[#38BDF8]" /> +91 95995 81651</span>
                        <span className="text-xs text-[#38BDF8] uppercase tracking-wider">Call</span>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="pt-4 border-t border-white/10 flex flex-col space-y-3 px-1">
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

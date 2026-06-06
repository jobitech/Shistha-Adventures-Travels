import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { getGenericWhatsAppURL } from '../utils';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltips briefly after some seconds to capture interest
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);

    const dismissTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 9000);

    return () => {
      clearTimeout(timer);
      clearTimeout(dismissTimer);
    };
  }, []);

  const handleOpenWhatsApp = () => {
    window.open(getGenericWhatsAppURL(), '_blank');
  };

  return (
    <div className="fixed right-4 bottom-4 md:right-8 md:bottom-8 z-50 flex flex-row-reverse items-center group pointer-events-none">
      <div className="relative flex items-center select-none pointer-events-auto">
        
        {/* Animated Speech Bubble Tooltip */}
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 10 }}
              onClick={handleOpenWhatsApp}
              className="absolute right-14 sm:right-16 bg-gradient-to-r from-emerald-500 to-teal-600 border border-emerald-400 text-white text-xs font-sans font-bold py-2 px-3.5 rounded-xl shadow-2xl flex items-center space-x-2 whitespace-nowrap cursor-pointer hover:from-emerald-600 hover:to-teal-700 transition-all duration-300"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span>Need help? Chat with Captain 🟢</span>
              
              {/* Backing Triangle Tail on Right */}
              <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-teal-600 rotate-45 border-r border-t border-emerald-400 pointer-events-none" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Button wrapper */}
        <motion.button
          id="floating-whatsapp-trigger"
          onClick={handleOpenWhatsApp}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-emerald-500 text-white shadow-2xl cursor-pointer hover:bg-emerald-600 transition-colors border border-emerald-404"
          aria-label="Contact us on WhatsApp"
        >
          {/* Pulsing glow ring backdrop */}
          <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-pulse" />
          <span className="absolute -inset-2 rounded-full bg-emerald-500/10 animate-ping opacity-60" />

          {/* Official WhatsApp Symbol */}
          <WhatsAppIcon size={24} className="relative text-white z-10" />
        </motion.button>
      </div>
    </div>
  );
};

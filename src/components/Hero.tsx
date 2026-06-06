import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Anchor, Mountain, Compass, ChevronDown, CheckCircle } from 'lucide-react';
import { getGenericWhatsAppURL } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';

// Import local hero images - main page carousel backgrounds
import hero1 from '../../assets/img1.png';
import hero2 from '../../assets/img2.avif';
import hero3 from '../../assets/img3.avif';
import hero4 from '../../assets/img4.avif';

const HERO_IMAGES = [hero1, hero2, hero3, hero4];

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  
  // Track scroll position of the hero section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  // Calculate parallax translations for main layers
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [0.45, 0.1]);
  
  // Parallax translations for decorative layers
  const cloudY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const mountainY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const triggerExplore = () => {
    const services = document.querySelector('#services');
    if (services) {
      const topOffset = services.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-[98vh] flex items-center justify-center overflow-hidden bg-[#051428] pt-24"
    >
      {/* Immersive Scenic Background Image Slideshow */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={{ y: bgY, scale: bgScale, opacity: bgOpacity }}
          className="absolute inset-0 w-full h-full"
        >
          {HERO_IMAGES.map((src, idx) => (
            <motion.img
              key={src}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: currentImageIndex === idx ? 1 : 0,
              }}
              style={{
                scale: currentImageIndex === idx ? 1.05 : 1
              }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              src={src}
              alt="Luxury Scenic Backdrop"
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none object-center brightness-75 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          ))}
        </motion.div>
        {/* Cinematic Ambient Glow and Grid Lines */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#051428]/90 via-[#051428]/45 to-[#051428] pointer-events-none" />
        <div className="absolute inset-0 bg-radial-at-t from-[#38BDF8]/10 via-[#051428]/55 to-[#051428] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      </div>
      
      {/* Floating Soft Glowing Highlights */}
      <div className="absolute top-[25%] left-[10%] w-[350px] h-[350px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse duration-10000" />
      <div className="absolute bottom-[15%] right-[5%] w-[450px] h-[450px] bg-[#38BDF8]/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      {/* Decorative Interactive Background Layers: Flying birds, moving clouds, mountain road peaks */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        
        {/* Animated Clouds (translated with parallax scroll) */}
        <motion.div 
          style={{ y: cloudY }}
          className="absolute top-[12%] left-[-10%] w-[250px] opacity-25"
        >
          <div style={{ animation: 'floatAcross 45s linear infinite' }}>
            <svg viewBox="0 0 100 100" fill="gray" className="w-full text-white/45">
              <path d="M10 50 C20 40,40 40,50 50 C60 40,80 40,90 50 C100 60,80 70,50 70 C20 70,0 60,10 50 Z" />
            </svg>
          </div>
        </motion.div>
        
        <motion.div 
          style={{ y: cloudY }}
          className="absolute top-[25%] right-[-10%] w-[350px] opacity-15"
        >
          <div style={{ animation: 'floatAcrossInverse 65s linear infinite' }}>
            <svg viewBox="0 0 100 100" fill="gray" className="w-full text-white/35">
              <path d="M10 50 C20 40,40 40,50 50 C60 40,80 40,90 50 C100 60,80 70,50 70 C20 70,0 60,10 50 Z" />
            </svg>
          </div>
        </motion.div>

        {/* Floating Birds representing travel freedom */}
        <div className="absolute top-[15%] left-[20%] w-[40px] h-[20px] opacity-30 animate-bounce duration-4000">
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-white w-full h-full">
            <path d="M0 50 Q25 10 50 50 Q75 10 100 50 Q50 30 0 50 Z" />
          </svg>
        </div>
        <div className="absolute top-[20%] left-[24%] w-[30px] h-[15px] opacity-20 animate-bounce duration-5000">
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-white w-full h-full">
            <path d="M0 50 Q25 10 50 50 Q75 10 100 50 Q50 30 0 50 Z" />
          </svg>
        </div>

        {/* Immersive Snowy Mountain Silhouette backdrop */}
        <motion.div 
          style={{ y: mountainY }}
          className="absolute bottom-0 left-0 w-full h-[40vh] opacity-25 flex items-end"
        >
          <svg viewBox="0 0 1440 320" className="w-full text-blue-900/60" fill="currentColor" preserveAspectRatio="none">
            <path d="M0,224 L120,181.3 C240,139,480,53,720,85.3 C960,117,1200,267,1320,341.3 L1440,416 L1440,320 L1320,320 C1200,320,960,320,720,320 C480,320,240,320,120,320 L0,320 Z"></path>
          </svg>
        </motion.div>

        {/* Luxury Cruiser Silhouette on Mountain road */}
        <div className="absolute bottom-[5%] left-[1.5%] right-[1.5%] h-1 bg-white/10 rounded-full">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent animate-pulse" />
        </div>
      </div>

      {/* Main Container Content */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center"
      >
        
        {/* Over-header Tagline Badge */}
        <motion.div
          id="hero-badge"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-[#38BDF8]/10 border border-[#38BDF8]/30 px-4 py-2 rounded-full mb-8 backdrop-blur-xl"
        >
          <Compass className="w-4 h-4 text-[#38BDF8] animate-spin-slow" />
          <span className="text-xs font-mono tracking-[0.2em] font-semibold text-[#38BDF8] uppercase">
            Explore More. Travel Better.
          </span>
        </motion.div>

        {/* Stellar Display Headline */}
        <motion.h1
          id="hero-headline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-extrabold text-white tracking-tight leading-none mb-6 max-w-5xl"
        >
          Explore India With <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-sky-300 to-indigo-400">
            Comfort & Adventure
          </span>
        </motion.h1>

        {/* Beautiful Supporting Subheadline */}
        <motion.p
          id="hero-subheadline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/70 text-sm sm:text-base md:text-lg font-sans font-light max-w-3xl leading-relaxed mb-10"
        >
          Delhi NCR's certified luxury fleet. Top-rated rent provider of premier <span className="text-[#38BDF8] font-semibold">Tempo Traveller in Delhi</span>, <span className="text-[#38BDF8] font-semibold">Gurgaon</span>, <span className="text-[#38BDF8] font-semibold">Haryana</span>, and <span className="text-[#38BDF8] font-semibold">Noida</span>. 
          Unmatched 12 to 20-seater group rentals and luxury Force Urbania services tailored for family adventures, corporate retreats, and mountain expeditions.
        </motion.p>

        {/* Action Button Blocks */}
        <motion.div
          id="hero-ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            id="hero-wa-btn"
            href={getGenericWhatsAppURL()}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-3 w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white py-4 px-8 rounded-full font-bold font-sans tracking-wide text-base shadow-xl shadow-emerald-500/30 transition-all border border-emerald-400 group"
          >
            <WhatsAppIcon size={20} className="text-white group-hover:scale-110 transition-transform" />
            <span>Book on WhatsApp</span>
          </a>
          <button
            id="hero-explore-btn"
            onClick={triggerExplore}
            className="flex items-center justify-center space-x-2 w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white font-semibold font-sans py-4 px-8 rounded-full border border-white/10 hover:border-white/20 transition-all text-base"
          >
            <span>Explore Services</span>
          </button>
        </motion.div>



        {/* Mini Trust Highlights */}
        <motion.div
          id="hero-trust-highlights"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-4xl text-left"
        >
          {[
            'Premium Seating Guaranteed',
            'Experienced Mountain Captains',
            'No Booking Hidden Fees',
            'Pan India Permit Ready'
          ].map((text, idx) => (
            <div key={idx} className="flex items-center space-x-2 bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 backdrop-blur-sm">
              <CheckCircle size={14} className="text-[#38BDF8] flex-shrink-0" />
              <span className="text-xs font-semibold text-white/85 font-sans">{text}</span>
            </div>
          ))}
        </motion.div>

        {/* Interactive Scroll Down Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-16 text-white/40 cursor-pointer hidden md:flex flex-col items-center select-none"
          onClick={triggerExplore}
        >
          <span className="text-xs font-mono uppercase tracking-widest mb-1.5 font-light">Scroll Down</span>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>

      {/* Internal Custom Keyframes for Animations */}
      <style>{`
        @keyframes floatAcross {
          0% { transform: translateX(-10%); }
          100% { transform: translateX(110vw); }
        }
        @keyframes floatAcrossInverse {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-110vw); }
        }
        .animate-spin-slow {
          animation: spin 15s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

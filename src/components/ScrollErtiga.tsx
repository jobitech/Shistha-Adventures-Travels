import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Compass, Navigation } from 'lucide-react';

export const ScrollErtiga: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [currentLocation, setCurrentLocation] = useState('Departing Delhi');

  const { scrollYProgress } = useScroll();

  // Listen to the scroll progress event
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
    setIsScrolling(true);

    // Clear timeout if there is one
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // Set timeout to detect when scroll stops (wheels stop spinning)
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 150);

    // Map scroll depth to travel route milestones
    const percentage = latest * 100;
    if (percentage < 15) {
      setCurrentLocation('Delhi NCR departure 🚗');
    } else if (percentage >= 15 && percentage < 35) {
      setCurrentLocation('Scenic Manali Valley 🏔️');
    } else if (percentage >= 35 && percentage < 55) {
      setCurrentLocation('Jaisalmer Fort Highways 🏜️');
    } else if (percentage >= 55 && percentage < 80) {
      setCurrentLocation('Western Ghats Western Pass 🌿');
    } else if (percentage >= 80 && percentage < 95) {
      setCurrentLocation('Goa Coastal Sunshine 🌊');
    } else {
      setCurrentLocation('Arrived at Gateway of India 🗺️');
    }
  });

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  // Compute vertical scroll translation (from top 4% to bottom 92% of the track)
  const carTopPosition = `${scrollProgress * 92}%`;

  // Render clickable travel checkpoints alongside the path
  const milestones = [
    { percent: 0, label: 'Delhi NCR', desc: 'HQ' },
    { percent: 0.25, label: 'Manali Pass', desc: 'Mountains' },
    { percent: 0.50, label: 'Rajasthan', desc: 'Heritage' },
    { percent: 0.75, label: 'Ghats Route', desc: 'Nature' },
    { percent: 1.0, label: 'Goa Coast', desc: 'Destination' }
  ];

  return (
    <div 
      className="fixed right-3 sm:right-8 top-32 bottom-24 w-12 sm:w-16 z-50 pointer-events-none select-none hidden md:flex flex-col items-center"
      id="scroll-ertiga-explorer"
    >
      {/* Immersive Vertical Highway Strip */}
      <div className="absolute inset-y-0 w-3.5 bg-slate-950/70 backdrop-blur-md rounded-full border border-white/10 shadow-inner flex flex-col items-center overflow-visible">
        
        {/* Yellow-Dashed center line representing Indian Highways */}
        <div 
          className="absolute inset-y-0 w-[2px] opacity-50"
          style={{
            backgroundImage: 'linear-gradient(to bottom, #f59e0b 50%, transparent 50%)',
            backgroundSize: '2px 14px',
            animation: isScrolling ? 'scrollRoad 0.6s linear infinite' : 'none'
          }}
        />

        {/* Milestone Pinpoints along the route */}
        {milestones.map((marker, idx) => {
          const isPassed = scrollProgress >= marker.percent;
          return (
            <button
              key={idx}
              className="absolute -translate-x-1/2 left-1/2 pointer-events-auto cursor-pointer group/marker focus:outline-none"
              style={{ top: `${marker.percent * 96}%` }}
              onClick={() => {
                window.scrollTo({
                  top: marker.percent * (document.body.scrollHeight - window.innerHeight),
                  behavior: 'smooth'
                });
              }}
              title={`Simulate ride to ${marker.label}: ${marker.desc}`}
            >
              {/* Pulsating Ring Indicator */}
              <div className={`relative flex h-3.5 w-3.5 items-center justify-center rounded-full transition-all duration-300 ${
                isPassed 
                  ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)] scale-110' 
                  : 'bg-slate-700/90 group-hover/marker:bg-slate-500 scale-90'
              }`}>
                {isPassed && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-60 animate-ping" />
                )}
              </div>

              {/* Floating micro-label on the right side of track */}
              <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-slate-900/95 border border-white/10 backdrop-blur-sm rounded-md px-2 py-0.5 text-[9px] font-mono font-bold text-white/90 whitespace-nowrap opacity-0 group-hover/marker:opacity-100 transition-opacity duration-200 shadow-xl pointer-events-none">
                {marker.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Floating Driving Section: Carriage containing only the clean top-down Suzuki Ertiga */}
      <div 
        className="absolute w-12 sm:w-16 left-1/2 -translate-x-1/2 transition-all duration-300 ease-out flex items-center justify-center pointer-events-auto"
        style={{ 
          top: carTopPosition,
        }}
      >
        {/* 
          CRITICAL FIX: This container holds the car artwork in its natural vertical top-down view.
          No rotations needed because we design the SVG pointing straight downstream!
        */}
        <button 
          className="relative pointer-events-auto cursor-pointer focus:outline-none"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          title="Drive back to Delhi (Top)!"
        >
          <div 
            className={`w-[24px] h-[48px] sm:w-[32px] sm:h-[64px] relative flex items-center justify-center transition-all duration-200 ${
              isScrolling ? 'scale-105' : 'hover:scale-110'
            }`}
          >
            {/* Glowing amber dual headlight beams pointing straight down */}
            <div className="absolute bottom-[-16px] left-[2px] w-3 h-12 bg-gradient-to-b from-amber-400/50 to-transparent rounded-b-full blur-[3px] pointer-events-none opacity-80" />
            <div className="absolute bottom-[-16px] right-[2px] w-3 h-12 bg-gradient-to-b from-amber-400/50 to-transparent rounded-b-full blur-[3px] pointer-events-none opacity-80" />

            {/* Exhaust puff emission trail pointing straight up */}
            {isScrolling && (
              <div className="absolute top-[-12px] left-1/2 -translate-x-1/2 flex flex-col space-y-0.5 items-center pointer-events-none">
                <span className="w-1 h-1 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '0s' }} />
                <span className="w-1 h-1 bg-white/20 rounded-full animate-ping" style={{ animationDelay: '0.2s' }} />
              </div>
            )}

            {/* SVG Vector bird's eye TOP-DOWN view of Suzuki Ertiga MPV */}
            <svg
              viewBox="0 0 40 80"
              className="w-full h-full text-sky-400 drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]"
              fill="currentColor"
            >
              <defs>
                <linearGradient id="ertigaTopBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
              </defs>

              {/* Tires protruding slightly from underneath (from above view) */}
              {/* Back Tires */}
              <rect x="2" y="14" width="3" height="8" rx="1.5" fill="#0f172a" />
              <rect x="35" y="14" width="3" height="8" rx="1.5" fill="#0f172a" />
              {/* Front Tires */}
              <rect x="2" y="58" width="3" height="8" rx="1.5" fill="#0f172a" />
              <rect x="35" y="58" width="3" height="8" rx="1.5" fill="#0f172a" />

              {/* Outer Ertiga Chassis Shell (Top-Down View) */}
              <path
                d="M 12 4
                   L 28 4
                   C 31 4, 34 5, 34 8
                   L 34 62
                   C 34 66, 33 71, 30 74
                   L 27 76
                   C 25 77.5, 15 77.5, 13 76
                   L 10 74
                   C 7 71, 6 66, 6 62
                   L 6 8
                   C 6 5, 9 4, 12 4 Z"
                fill="url(#ertigaTopBodyGrad)"
              />

              {/* Front Windshield Glass (Slightly curved trapezoid, facing down) */}
              <path
                d="M 10 52
                   L 30 52
                   C 31 54, 31 57, 28 60
                   L 12 60
                   C 9 57, 9 54, 10 52 Z"
                fill="#020617"
              />

              {/* Front windshield glossy light reflection strip */}
              <path
                d="M 12 53
                   L 22 53
                   L 18 58
                   L 11 58 Z"
                fill="#e0f2fe"
                opacity="0.25"
              />

              {/* Panoramic Roof / Cabin Top Panel */}
              <rect x="9.5" y="24" width="21" height="24" rx="3" fill="#0284c7" stroke="#0ea5e9" strokeWidth="0.8" />
              {/* Panoramic glass moonroof window */}
              <rect x="12" y="27" width="16" height="11" rx="1.5" fill="#090d16" />
              <line x1="12" y1="32" x2="28" y2="32" stroke="#1e293b" strokeWidth="0.5" />

              {/* Roof Rails (A distinguishing lifestyle feature of Suzuki Ertiga!) */}
              <rect x="7.5" y="16" width="1.5" height="42" rx="0.75" fill="#0f172a" opacity="0.6" />
              <rect x="31" y="16" width="1.5" height="42" rx="0.75" fill="#0f172a" opacity="0.6" />

              {/* Rear glass window */}
              <path
                d="M 10.5 8
                   L 29.5 8
                   L 28 12
                   L 12 12 Z"
                fill="#020617"
              />

              {/* Left & Right Side Mirrors (Protruding from cabin near front windshield) */}
              <path d="M 5.8 52 C 4.5 52, 3.5 50, 3.5 48.5 C 3.5 47, 4.5 47, 5.8 48 L 6 52 Z" fill="#0ea5e9" />
              <path d="M 34.2 52 C 35.5 52, 36.5 50, 36.5 48.5 C 36.5 47, 35.5 47, 34.2 48 L 34 52 Z" fill="#0ea5e9" strokeWidth="0.5" />

              {/* Front Bonnet / Hood Detail Lines */}
              <path d="M 13 61 L 11 71 C 11 73, 14 74, 15 74" fill="none" stroke="#e0f2fe" strokeWidth="0.6" opacity="0.4" />
              <path d="M 27 61 L 29 71 C 29 73, 26 74, 25 74" fill="none" stroke="#e0f2fe" strokeWidth="0.6" opacity="0.4" />
              
              {/* Chrome Suzuki Logo Badge on Front Grille */}
              <path d="M 19 76 L 21 76 L 20 77.2 Z" fill="#ffffff" />

              {/* Headlights (Bottom left & Bottom Right) */}
              <path d="M 7.5 72 L 10 74.5 L 9 75.8 C 8 75, 7 73.5, 7.5 72 Z" fill="#fbbf24" />
              <path d="M 32.5 72 L 30 74.5 L 31 75.8 C 32 75, 33 73.5, 32.5 72 Z" fill="#fbbf24" />

              {/* Brake lights (Top Left & Top Right) */}
              <rect x="7" y="4.5" width="4" height="2" rx="0.5" fill="#f43f5e" />
              <rect x="29" y="4.5" width="4" height="2" rx="0.5" fill="#f43f5e" />
            </svg>
          </div>
        </button>
      </div>

      {/* Interactive highway styling script */}
      <style>{`
        @keyframes scrollRoad {
          0% { background-position-y: 0px; }
          100% { background-position-y: 28px; }
        }
      `}</style>
    </div>
  );
};

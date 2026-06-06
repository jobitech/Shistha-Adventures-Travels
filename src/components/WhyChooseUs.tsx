import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Bus, Compass, MessageSquare, Volume2, ShieldAlert, Sparkles, Navigation } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

// High-fidelity local items adhering to user's layout & custom SEO text
const VALUES = [
  {
    id: 'fleet',
    title: 'Modern Fleet',
    description: 'Every vehicle in our elite Delhi NCR fleet is less than 3 years old and meticulously maintained for absolute tour comfort.',
    icon: Bus,
    angle: -90, // target angle when selected
  },
  {
    id: 'safety',
    title: 'Safety First',
    description: 'GPS tracking, certified speed limiters, and professional licensed drivers managing every road mile across India.',
    icon: ShieldCheck,
    angle: -30,
  },
  {
    id: 'adventure',
    title: 'Adventure Experts',
    description: 'In-depth local knowledge of offbeat routes, hidden valleys, and premium camp coordinates across India.',
    icon: Compass,
    angle: 30,
  },
  {
    id: 'support',
    title: 'Instant Support',
    description: '24/7 high-priority support on WhatsApp directly with our fleet command managers.',
    icon: MessageSquare,
    angle: 90,
  },
];

export const WhyChooseUs: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(1); // default "Safety First" active
  const [steerAngle, setSteerAngle] = useState<number>(-30); // starts at Safety First's -30 deg
  const [isDragging, setIsDragging] = useState(false);
  
  // Custom interactive dashboard states
  const [cruiseActive, setCruiseActive] = useState(true);
  const [cabinAC, setCabinAC] = useState('AUTO COOL 21°C');
  const [hornActive, setHornActive] = useState(false);
  const [dashboardMsg, setDashboardMsg] = useState('Certified Premium Captain Active');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const wheelRef = useRef<HTMLDivElement>(null);
  const prevAngleRef = useRef<number>(-30);
  const dragStartAngle = useRef<number>(0);
  const baseRotation = useRef<number>(-30);

  // Audio synthesizer functions to match physical feedback
  const playTick = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, ctx.currentTime);
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.04);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch (e) {}
  };

  const playChime = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const playTone = (freq: number, delay: number, vol: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + delay + 0.35);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.4);
      };
      playTone(523.25, 0, 0.04); // C5
      playTone(659.25, 0.08, 0.03); // E5
    } catch (e) {}
  };

  const playHornSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(420, ctx.currentTime);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(440, ctx.currentTime);
      gain.gain.setValueAtTime(0.07, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.28);
      osc1.start();
      osc2.start();
      osc1.stop(ctx.currentTime + 0.28);
      osc2.stop(ctx.currentTime + 0.28);
    } catch (e) {}
  };

  // Drag calculation helper
  const handleDragStart = (clientX: number, clientY: number) => {
    if (!wheelRef.current) return;
    setIsDragging(true);
    const rect = wheelRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const initialAngleRad = Math.atan2(clientY - centerY, clientX - centerX);
    const initialAngleDeg = (initialAngleRad * 180) / Math.PI;
    dragStartAngle.current = initialAngleDeg;
    baseRotation.current = steerAngle;
  };

  const handleDragMove = (clientX: number, clientY: number) => {
    if (!isDragging || !wheelRef.current) return;
    const rect = wheelRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const currentAngleRad = Math.atan2(clientY - centerY, clientX - centerX);
    const currentAngleDeg = (currentAngleRad * 180) / Math.PI;

    let delta = currentAngleDeg - dragStartAngle.current;
    let newAngle = baseRotation.current + delta;

    // Dampen/constrain rotation between -160 and 160 degrees for a satisfying steering lock limit
    if (newAngle < -160) newAngle = -160;
    if (newAngle > 160) newAngle = 160;

    setSteerAngle(Math.round(newAngle));

    // Audio physical feedback ticking
    if (Math.abs(newAngle - prevAngleRef.current) > 12) {
      playTick();
      prevAngleRef.current = newAngle;
    }

    // Automatically bind the closest card selection
    let closestIdx = 0;
    let minDiff = Infinity;
    VALUES.forEach((val, idx) => {
      const diff = Math.abs(val.angle - newAngle);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });

    if (closestIdx !== selectedIdx) {
      setSelectedIdx(closestIdx);
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // Wire mouse and touch movements
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      handleDragMove(e.clientX, e.clientY);
    };
    const onMouseUp = () => {
      handleDragEnd();
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        handleDragMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => {
      handleDragEnd();
    };

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onTouchEnd);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [isDragging, steerAngle]);

  // Click card helper - auto animate wheel rotation to mapped index
  const selectValueCard = (idx: number) => {
    setSelectedIdx(idx);
    const targetAngle = VALUES[idx].angle;
    setSteerAngle(targetAngle);
    playChime();
    
    // Dynamic message
    if (idx === 0) setDashboardMsg('Premium Fleet Mode Ready');
    if (idx === 1) setDashboardMsg('GPS Tracker: Secure 100%');
    if (idx === 2) setDashboardMsg('Next stop: Manali Highlands');
    if (idx === 3) setDashboardMsg('Delhi/NCR Command Connected');
  };

  const handleHornClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHornActive(true);
    playHornSound();
    setDashboardMsg('🎺 Mercedes Horn Sounded!');
    setTimeout(() => setHornActive(false), 200);
  };

  const toggleCruise = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCruiseActive(!cruiseActive);
    playChime();
    setDashboardMsg(cruiseActive ? 'Cruise System Standard Mode' : 'Cruise Locked: 80 km/h Active');
  };

  const adjustAC = (e: React.MouseEvent) => {
    e.stopPropagation();
    playTick();
    const modes = ['AUTO COOL 18°C', 'MIST MODIFIER ON', 'MAX BLOW 22°C', 'ECONOMY AC 24°C'];
    const currentModeIdx = modes.indexOf(cabinAC);
    const nextMode = modes[(currentModeIdx + 1) % modes.length];
    setCabinAC(nextMode);
    setDashboardMsg(`AC set to ${nextMode}`);
  };

  const triggerCabinGlow = (e: React.MouseEvent) => {
    e.stopPropagation();
    playChime();
    setDashboardMsg('LED Cabin Ambient: Ocean Cyan Night');
  };

  return (
    <section
      id="why-us"
      className="py-24 bg-[#051428] relative overflow-hidden text-white"
    >
      {/* Dynamic Aurora-like Radial lighting that moves with steering rotation */}
      <div 
        className="absolute top-[40%] right-[10%] w-[500px] h-[550px] bg-[#38BDF8]/5 rounded-full blur-[140px] pointer-events-none transition-transform duration-500" 
        style={{ transform: `translateX(${steerAngle * 0.4}px) translateY(${Math.abs(steerAngle) * 0.2}px)` }}
      />
      <div className="absolute top-[20%] left-[5%] w-[400px] h-[400px] bg-emerald-500/[0.02] rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Unmatched Standard top grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column values */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-[#38BDF8] text-xs font-mono font-bold tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase inline-block">
                Unmatched Standard
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
                Why Discerning Travelers Choose Shistha
              </h2>
              <p className="text-white/60 font-sans font-light text-base leading-relaxed">
                Experience road tours optimized for ultimate safety, comfort, and peace of mind with the top-certified <span className="text-emerald-400 font-semibold font-sans">Tempo Traveller in Delhi</span>, <span className="text-[#38BDF8] font-semibold">Gurgaon</span>, <span className="text-[#38BDF8] font-semibold">Haryana</span>, and <span className="text-[#38BDF8] font-semibold">Noida</span>.
              </p>
            </div>

            {/* Interactive Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VALUES.map((item, idx) => {
                const isActive = selectedIdx === idx;
                const Icon = item.icon;
                return (
                  <button
                    id={`value-card-${item.id}`}
                    key={item.id}
                    onClick={() => selectValueCard(idx)}
                    className={`text-left p-6 rounded-2xl border transition-all duration-300 relative group overflow-hidden cursor-pointer ${
                      isActive 
                        ? 'bg-[#38BDF8]/10 border-[#38BDF8]/40 shadow-lg shadow-[#38BDF8]/5 ring-1 ring-[#38BDF8]/20' 
                        : 'bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]'
                    }`}
                  >
                    {/* Active highlight glow spot */}
                    {isActive && (
                      <div className="absolute top-0 right-0 w-24 h-24 bg-[#38BDF8]/10 rounded-full blur-xl pointer-events-none" />
                    )}

                    <div className="relative z-10 flex flex-col space-y-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                        isActive 
                          ? 'bg-[#38BDF8] text-[#051428] shadow-lg shadow-[#38BDF8]/30 scale-105' 
                          : 'bg-white/5 text-white/70 group-hover:bg-white/10 group-hover:text-white'
                      }`}>
                        <Icon size={20} />
                      </div>

                      <div className="space-y-1">
                        <h4 className={`font-sans font-bold text-sm sm:text-base transition-colors ${
                          isActive ? 'text-[#38BDF8]' : 'text-white group-hover:text-[#38BDF8]'
                        }`}>
                          {item.title}
                        </h4>
                        <p className="text-white/50 text-[12px] sm:text-xs font-sans font-light leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Premium sound toggle and quick tips */}
            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <span className="text-xs font-mono text-white/40 flex items-center space-x-2">
                <span className="flex h-1.5 w-1.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                <span>SPIN OR DRAG THE WHEEL TO TEST</span>
              </span>
              
              <button
                onClick={() => {
                  setSoundEnabled(!soundEnabled);
                  playTick();
                }}
                className={`flex items-center space-x-1.5 py-1 px-3 rounded-full text-[10px] font-mono tracking-wider font-bold uppercase transition-colors ${
                  soundEnabled 
                    ? 'bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20' 
                    : 'bg-white/[0.04] text-white/40 border border-white/5'
                }`}
              >
                <Volume2 size={12} className={soundEnabled ? 'animate-pulse' : ''} />
                <span>SOUNDS: {soundEnabled ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>

          {/* Right Column - Luxury Integrated Interactive Dashboard & Dynamic Steering */}
          <div className="lg:col-span-7 flex flex-col justify-center items-center py-4 relative">
            
            {/* Top Right badge element */}
            <div className="absolute top-1 right-2 sm:right-6 lg:-top-6 z-20 pointer-events-none select-none">
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-[#051428]/95 border border-[#38BDF8]/20 backdrop-blur-lg rounded-2xl py-2.5 px-4 shadow-2xl flex flex-col items-center"
              >
                <span className="text-[#38BDF8] text-lg font-mono font-extrabold tracking-tight">500+</span>
                <span className="text-white/60 text-[9px] font-sans font-semibold uppercase tracking-wider">Happy Expeditions</span>
              </motion.div>
            </div>

            {/* Bottom Left badge element */}
            <div className="absolute bottom-1 left-2 sm:left-4 lg:-bottom-6 z-20 pointer-events-none select-none">
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-[#051428]/95 border border-emerald-500/20 backdrop-blur-lg rounded-2xl py-2.5 px-4 shadow-2xl flex flex-col items-center"
              >
                <span className="text-emerald-400 text-lg font-mono font-extrabold tracking-tight">4.9/5</span>
                <span className="text-white/60 text-[9px] font-sans font-semibold uppercase tracking-wider">Customer Rating</span>
              </motion.div>
            </div>

            {/* Master Steering Container */}
            <div className="relative w-[340px] h-[340px] sm:w-[450px] sm:h-[450px] md:w-[480px] md:h-[480px] flex items-center justify-center">
              
              {/* Concentric Ambient Rings */}
              <div className="absolute w-[100%] h-[100%] rounded-full border border-white/[0.02]" />
              <div className="absolute w-[91%] h-[91%] rounded-full border border-white/[0.03]" />
              
              {/* Floating highlighted neon ring behind wheel that rotates */}
              <div 
                className="absolute w-[76%] h-[76%] rounded-full border-2 border-dashed border-[#38BDF8]/20 transition-all duration-300 pointer-events-none flex items-center justify-center"
                style={{ transform: `rotate(${steerAngle}deg)`, borderColor: isDragging ? '#10B981 font-semibold opacity-40' : '#38BDF8 opacity-20' }}
              >
                {/* Active sector lights */}
                <div className="absolute top-1.5 w-3 h-3 rounded-full bg-[#38BDF8] shadow-lg shadow-[#38BDF8]/80 animate-ping" />
                <div className="absolute bottom-1.5 w-2 h-2 rounded-full bg-[#38BDF8]/40" />
                <div className="absolute left-1.5 w-2 h-2 rounded-full bg-[#38BDF8]/40" />
                <div className="absolute right-1.5 w-2 h-2 rounded-full bg-[#38BDF8]/40" />
              </div>

              {/* Solid Blue/Green outer visual control circle */}
              <div className="absolute w-[83%] h-[83%] rounded-full border border-[#38BDF8]/10 flex items-center justify-center pointer-events-none">
                <div className={`absolute -inset-1 rounded-full border border-emerald-500/10 transition-opacity duration-300 ${isDragging ? 'opacity-100' : 'opacity-0'}`} />
              </div>

              {/* Realistic Instrument Dash Cluster (Tucked Behind Wheel) */}
              <div className="absolute top-[8%] w-[84%] bg-[#020C1B] border border-white/5 rounded-t-[100px] h-[40%] overflow-hidden flex flex-col justify-end items-center px-4 pb-2 z-0 shadow-inner">
                {/* Dial background grid */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-950/40 via-transparent to-transparent opacity-50" />
                
                {/* Speedometer Left */}
                <div className="absolute left-5 bottom-2 flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full border-2 border-dashed border-[#38BDF8]/30 flex items-center justify-center relative">
                    <span className="text-[10px] font-mono font-bold text-white/50">km/h</span>
                    {/* Simulated needle */}
                    <div 
                      className="absolute bottom-1/2 left-1/2 w-7 h-[1.5px] bg-[#38BDF8] origin-left-center transition-transform duration-300" 
                      style={{ transformOrigin: '0% 50%', transform: `translate(-50%, -50%) rotate(${-120 + Math.abs(steerAngle) * 0.9}deg)` }}
                    />
                  </div>
                  <span className="text-[11px] font-mono font-extrabold text-[#38BDF8] mt-1">{Math.floor(70 + Math.abs(steerAngle) * 0.45)} km/h</span>
                </div>

                {/* Center Digital Command Screen */}
                <div className="w-[45%] h-[65%] border border-[#38BDF8]/20 bg-[#031124] rounded-lg p-2.5 flex flex-col justify-between items-center z-10 shadow-2xl relative select-none">
                  {/* Glass reflections */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.03] to-transparent pointer-events-none" />
                  
                  <div className="w-full flex items-center justify-between text-[8px] font-mono font-semibold tracking-wider text-white/40 border-b border-white/[0.04] pb-1">
                    <span className="text-emerald-500">GEAR (D)</span>
                    <span className="text-[#38BDF8]">{Math.floor(21 + Math.abs(steerAngle) * 0.05)}°C</span>
                  </div>

                  {/* Active Destination/Mode text on wheel angle */}
                  <div className="text-center my-1 w-full flex flex-col items-center">
                    <span className="text-[#38BDF8] text-[9px] font-semibold tracking-wider font-mono uppercase bg-[#38BDF8]/10 py-0.5 px-2 rounded w-full truncate text-center">
                      {VALUES[selectedIdx].title}
                    </span>
                    <span className="text-[8px] font-sans font-light text-white/70 mt-1 uppercase tracking-tight block">
                      {dashboardMsg}
                    </span>
                  </div>

                  <div className="w-full pt-1 border-t border-white/[0.04] flex items-center justify-between text-[7px] font-mono text-white/50">
                    <span>GPS: LINKED</span>
                    <span className="text-[#38BDF8] animate-pulse">TRIP: {Math.floor(480 + Math.abs(steerAngle) * 4.3)}km</span>
                  </div>
                </div>

                {/* Tachometer Right */}
                <div className="absolute right-5 bottom-2 flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full border-2 border-dashed border-emerald-500/30 flex items-center justify-center relative">
                    <span className="text-[9px] font-mono text-white/40">rpm x1k</span>
                    {/* Simulated needle */}
                    <div 
                      className="absolute bottom-1/2 left-1/2 w-7 h-[1.5px] bg-emerald-400 origin-left-center transition-transform duration-300" 
                      style={{ transformOrigin: '0% 50%', transform: `translate(-50%, -50%) rotate(${-110 + Math.abs(steerAngle) * 0.6}deg)` }}
                    />
                  </div>
                  <span className="text-[11px] font-mono font-extrabold text-emerald-400 mt-1">{Math.floor(2 + Math.abs(steerAngle) * 0.015)}k RPM</span>
                </div>
              </div>

              {/* Luxurious Interactive Steering Wheel */}
              <div 
                ref={wheelRef}
                onMouseDown={(e) => handleDragStart(e.clientX, e.clientY)}
                onTouchStart={(e) => {
                  if (e.touches[0]) handleDragStart(e.touches[0].clientX, e.touches[0].clientY);
                }}
                style={{ transform: `rotate(${steerAngle}deg)` }}
                className="absolute w-[74%] h-[74%] rounded-full z-10 flex items-center justify-center transition-transform duration-75 select-none touch-none cursor-grab active:cursor-grabbing"
              >
                {/* 1. Outer Steering Leather Wheel Ring */}
                <div className="absolute inset-0 rounded-full border-[18px] sm:border-[24px] border-[#152335] shadow-[inset_0_4px_12px_rgba(30,41,59,0.9),_0_0_15px_rgba(0,0,0,0.8)] flex items-center justify-center select-none">
                  {/* Grip leather stitching seam dots */}
                  <div className="absolute inset-[3px] rounded-full border border-dashed border-white/5" />
                  
                  {/* Top center marker (luxury racing stripe indicator) */}
                  <div className="absolute top-0 w-3.5 sm:w-4.5 h-[5px] sm:h-[6px] bg-[#38BDF8] z-20 rounded-full shadow-lg shadow-[#38BDF8]/60" />
                </div>

                {/* 2. Steel Inner Core Spoke */}
                <div className="absolute w-[91%] h-[60px] bg-gradient-to-b from-[#1D2B3D] to-[#0A1321] border-y border-white/10 z-10 flex items-center justify-between px-6 shadow-2xl">
                  
                  {/* LEFT CONTROL BUTTONS COLUMN (Interactive Buttons) */}
                  <div className="flex flex-col items-center justify-center space-y-1 select-none pointer-events-auto">
                    <div className="flex space-x-1">
                      <button 
                        onClick={toggleCruise}
                        title="Toggle Cruise Speed"
                        className={`text-[8px] font-bold font-mono px-1 border border-white/10 rounded transition-all flex items-center justify-center ${
                          cruiseActive 
                            ? 'bg-[#38BDF8]/20 border-[#38BDF8]/50 text-[#38BDF8]' 
                            : 'bg-white/5 text-white/50 hover:bg-white/10'
                        }`}
                      >
                        CRUISE
                      </button>
                      <button 
                        onClick={adjustAC}
                        title="Toggle Cabin AC Blowers"
                        className="text-[8px] font-bold font-mono px-1 bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 rounded"
                      >
                        AC MODE
                      </button>
                    </div>
                    <span className="text-[7px] font-semibold text-white/40 tracking-wider">SET TEMP</span>
                  </div>

                  {/* RIGHT CONTROL BUTTONS COLUMN (Interactive Buttons) */}
                  <div className="flex flex-col items-center justify-center space-y-1 select-none pointer-events-auto">
                    <div className="flex space-x-1">
                      <button 
                        onClick={triggerCabinGlow}
                        title="Alternate LED light levels"
                        className="text-[8px] font-bold font-mono px-1.5 py-0.5 bg-white/5 border border-white/10 text-emerald-400 hover:bg-emerald-500/10 rounded"
                      >
                        LED GLOW
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          playTick();
                          setDashboardMsg('Expedition Routes Calibrated 🏔️');
                        }}
                        className="text-[8px] font-bold font-mono px-1 bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 rounded"
                      >
                        MAPS
                      </button>
                    </div>
                    <span className="text-[7px] font-semibold text-white/40 tracking-wider">CABIN ASSIST</span>
                  </div>
                </div>

                {/* 3. Bottom SPOKE Column (Luxury Mercedes structural look) */}
                <div className="absolute bottom-[2%] w-[40px] sm:w-[50px] h-[37%] bg-gradient-to-b from-[#182536] to-[#0A1321] border-x border-b border-white/10 z-0 shadow-lg" />

                {/* 4. Luxury Center Leather Hub (Pulsing glowing ring, Horn button) */}
                <button 
                  onClick={handleHornClick}
                  className={`absolute w-[100px] h-[100px] sm:w-[124px] sm:h-[124px] rounded-full border-4 border-[#121B29] bg-gradient-to-tr from-[#1B293A] to-[#0B1321] shadow-2xl flex flex-col items-center justify-center z-20 pointer-events-auto transition-all ${
                    hornActive ? 'ring-4 ring-emerald-500/40 scale-95 border-emerald-500' : 'hover:scale-[1.03] hover:shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                  }`}
                  title="Click to Sound luxury horn!"
                >
                  <div className="absolute inset-2 rounded-full border border-dashed border-white/[0.04]" />
                  
                  {/* Luxury Chrome center layout ring */}
                  <div className="w-[85px] h-[85px] sm:w-[105px] sm:h-[105px] rounded-full border border-white/10 flex flex-col items-center justify-center relative">
                    
                    {/* Dynamic logo - elegant premium compass star or steering star */}
                    <div className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
                      <div className="absolute inset-0 bg-[#38BDF8]/5 rounded-full blur" />
                      
                      {/* Polished Shiny 3-Point Luxury Star geometry */}
                      <svg viewBox="0 0 100 100" className={`w-full h-full text-white/95 filter transition-all ${hornActive ? 'text-emerald-400 drop-shadow-[0_0_12px_#34D399]' : 'text-white'}`}>
                        <path fill="currentColor" d="M50 5 L55 45 L95 50 L55 55 L50 95 L45 55 L5 50 L45 45 Z" />
                        <circle cx="50" cy="50" r="14" fill="#0A1321" />
                        <path fill="currentColor" d="M50 15 L52 48 L85 50 L52 52 L50 85 L48 52 L15 50 L48 48 Z" opacity="0.6" />
                      </svg>
                    </div>

                    {/* Miniature horn key labeling */}
                    <span className="text-[7px] font-mono font-bold uppercase text-white/40 tracking-widest mt-1.5">HORN</span>
                  </div>

                  {/* Absolute outer alignment shine */}
                  <div className="absolute -inset-1 rounded-full border border-[#38BDF8]/5" />
                </button>
              </div>

              {/* Instructions badge overlay on top edge of wheel center */}
              <div className="absolute bottom-[2%] text-center text-[10px] font-mono tracking-widest text-[#38BDF8]/40 pointer-events-none select-none z-20">
                DRAG WHEEL TO TOUR • CLICK STAR TO HORN
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic CTA alert section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-blue-950/40 via-[#071A35]/30 to-indigo-950/40 border border-white/5 rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        >
          {/* Subtle decoration dots on backdrop */}
          <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-cyan-500/5 rounded-full blur-2xl" />
          
          <div className="space-y-1 max-w-xl">
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-bold uppercase flex items-center space-x-1">
              <Sparkles size={10} />
              <span>Certified Group Rentals</span>
            </span>
            <p className="text-lg sm:text-xl font-sans font-bold text-white">Ready for supreme mountain road comfort?</p>
            <p className="text-white/50 text-xs sm:text-sm font-sans font-light">
              Get an transparent, all-inclusive budget calculation for your group customized with premium Maharaja seating, certified drivers, and instant road support.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a
              id="quote-cta-btn-whatsapp"
              href="https://wa.me/919625333109?text=Hi%20Shistha%20Travels,%20I%20would%20like%20to%20get%20a%20price%20quote%20for%20a%20Tempo%20Traveller%20rental."
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold font-sans tracking-wide py-3.5 px-6 rounded-2xl text-xs sm:text-sm transition-all shadow-lg shadow-emerald-500/15 flex items-center justify-center space-x-2 border border-emerald-400 text-center"
            >
              <WhatsAppIcon size={14} className="text-white" />
              <span>Request Quote on WhatsApp</span>
            </a>
            
            <a
              id="quote-cta-btn"
              href="#booking"
              className="bg-[#38BDF8] hover:bg-sky-400 text-[#071A35] font-bold font-sans tracking-wide py-3.5 px-6 rounded-2xl text-xs sm:text-sm transition-all shadow-lg shadow-[#38BDF8]/20 flex items-center justify-center space-x-2 text-center"
            >
              <Navigation size={14} />
              <span>Plan Custom Route</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

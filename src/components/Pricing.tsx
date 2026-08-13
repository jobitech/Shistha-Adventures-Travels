import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Receipt, Compass, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';
import { getVehicleWhatsAppURL } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';

// Import local vehicle images
import img31 from '../../assets/img31.png';
import img6 from '../../assets/img6.jpg';
import img32 from '../../assets/img32.jpg';
import img10 from '../../assets/img10.avif';
import img8 from '../../assets/img8.png';

interface RateDetail {
  title: string;
  price: string;
  km_limit?: string;
  extra_km?: string;
  extra_hour?: string;
  min_km?: string;
  driver_allowance?: string;
}

interface PriceCard {
  id: string;
  name: string;
  capacityText: string;
  image: string;
  localRate?: RateDetail;
  outstationRate: RateDetail;
  badge?: string;
}

export const Pricing: React.FC = () => {
  const [billingTab, setBillingTab] = useState<'both' | 'local' | 'outstation'>('both');

  const pricingData: PriceCard[] = [
    {
      id: 'tt-12-pricing',
      name: '12 Seater Tempo Traveller',
      capacityText: 'Best for 10-12 Travelers',
      image: img31,
      badge: 'Most Popular',
      localRate: {
        title: 'Delhi Local Use',
        price: '₹8,500',
        km_limit: '80 KM included',
        extra_km: '₹30/KM',
        extra_hour: '₹400/hour'
      },
      outstationRate: {
        title: 'Outstation Travel',
        price: '₹30/KM',
        min_km: 'Minimum 250 KM / day',
        driver_allowance: '₹500 / day support'
      }
    },
    {
      id: 'tt-16-pricing',
      name: '16 Seater Tempo Traveller',
      capacityText: 'Best for 12-16 Travelers',
      image: img6,
      localRate: {
        title: 'Delhi Local Use',
        price: '₹9,000',
        km_limit: '80 KM included',
        extra_km: '₹35/KM',
        extra_hour: '₹1,000/hour'
      },
      outstationRate: {
        title: 'Outstation Travel',
        price: '₹35/KM',
        min_km: 'Minimum 250 KM / day',
        driver_allowance: '₹500 / day support'
      }
    },
    {
      id: 'tt-20-pricing',
      name: '20 Seater Tempo Traveller',
      capacityText: 'Best for Large Groups (16-20)',
      image: img32,
      badge: 'Group Choice',
      outstationRate: {
        title: 'Outstation Travel',
        price: '₹40/KM',
        min_km: 'Minimum 250 KM / day',
        driver_allowance: '₹500 / day support'
      }
    },
    {
      id: 'urbania-16-pricing',
      name: '16 Seater Force Urbania',
      capacityText: 'Next-Gen Luxury Cruiser',
      image: img10,
      badge: 'Ultra Premium',
      localRate: {
        title: 'Delhi Local Use',
        price: '₹8,500',
        km_limit: '80 KM included',
        extra_km: '₹40/KM',
        extra_hour: '₹1,000/hour'
      },
      outstationRate: {
        title: 'Outstation Travel',
        price: '₹40/KM',
        min_km: 'Minimum 250 KM / day',
        driver_allowance: '₹700 / day support'
      }
    }
  ];

  const handleWhatsAppBook = (name: string) => {
    window.open(getVehicleWhatsAppURL(name), '_blank');
  };

  return (
    <section id="pricing" className="py-24 bg-[#051428] relative text-white border-t border-white/5 overflow-hidden">
      {/* Dynamic Background elements */}
      <div className="absolute top-[10%] left-[-10%] w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-10%] w-[450px] h-[450px] bg-sky-505/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#38BDF8] text-xs font-mono tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase inline-block">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mt-4 text-white">
            Simple, Honest Fleet Rates
          </h2>
          <p className="text-white/60 font-sans font-light mt-4 text-sm sm:text-base md:text-lg">
            No dynamic surge pricing or hidden booking fees. Choose below between Delhi local transit or scenic outstation cruising rates.
          </p>

          {/* Tab Filter switcher */}
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 max-w-md mx-auto mt-8">
            <button
              id="btn-tab-both"
              onClick={() => setBillingTab('both')}
              className={`flex-1 py-2 px-3 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
                billingTab === 'both' ? 'bg-[#38BDF8] text-[#071A35]' : 'text-white/70 hover:text-white'
              }`}
            >
              All Packages
            </button>
            <button
              id="btn-tab-local"
              onClick={() => setBillingTab('local')}
              className={`flex-1 py-2 px-3 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
                billingTab === 'local' ? 'bg-[#38BDF8] text-[#071A35]' : 'text-white/70 hover:text-white'
              }`}
            >
              Delhi Local
            </button>
            <button
              id="btn-tab-outstation"
              onClick={() => setBillingTab('outstation')}
              className={`flex-1 py-2 px-3 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
                billingTab === 'outstation' ? 'bg-[#38BDF8] text-[#071A35]' : 'text-white/70 hover:text-white'
              }`}
            >
              Outstation Use
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {pricingData.map((card, idx) => {
            // Show logical local pricing block
            const showLocal = (billingTab === 'both' || billingTab === 'local') && card.localRate;
            // Show logical outstation pricing block
            const showOutstation = (billingTab === 'both' || billingTab === 'outstation');

            return (
              <motion.div
                id={card.id}
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-900/60 border border-white/10 hover:border-[#38BDF8]/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between group/pcard transition-all duration-300"
              >
                {/* Visual Header Image */}
                <div className="relative h-44 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10" />
                  {card.badge && (
                    <span className="absolute top-3 right-3 z-20 bg-amber-400 text-slate-950 font-sans font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md">
                      {card.badge}
                    </span>
                  )}
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-full object-cover group-hover/pcard:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-4 z-20">
                    <h3 className="font-sans font-bold text-lg sm:text-xl text-white leading-tight">
                      {card.name}
                    </h3>
                    <p className="text-[#38BDF8] text-xs font-mono tracking-wide mt-1">
                      {card.capacityText}
                    </p>
                  </div>
                </div>

                {/* Rates Sections */}
                <div className="p-5 sm:p-6 flex-grow space-y-5">
                  
                  {/* LOCAL RATE CONTAINER */}
                  {showLocal ? (
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-2">
                      <div className="flex justify-between items-center pb-2 border-b border-white/5">
                        <span className="text-xs font-mono text-white/50 tracking-wider uppercase font-semibold">Local Delhi</span>
                        <span className="text-emerald-400 font-sans font-extrabold text-base sm:text-lg">{card.localRate?.price}</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-white/85 font-sans">
                        <li className="flex items-center justify-between">
                          <span className="text-white/60">Base Coverage:</span>
                          <span className="font-semibold text-white">{card.localRate?.km_limit}</span>
                        </li>
                        <li className="flex items-center justify-between">
                          <span className="text-white/60">Max Clause:</span>
                          <span className="font-semibold text-white">Maximum 8 hours OR 80 km</span>
                        </li>
                        <li className="flex items-center justify-between">
                          <span className="text-white/60">Extra Distance:</span>
                          <span className="font-semibold text-white">{card.localRate?.extra_km}</span>
                        </li>
                        <li className="flex items-center justify-between">
                          <span className="text-white/60">Extra Hours:</span>
                          <span className="font-semibold text-[#38BDF8]">{card.localRate?.extra_hour}</span>
                        </li>
                      </ul>
                    </div>
                  ) : billingTab === 'local' ? (
                    <div className="bg-red-500/10 border border-red-500/10 rounded-2xl p-4 text-center">
                      <p className="text-xs font-sans text-red-300">This fleet is optimized strictly for high altitude mountain expeditions & outstation trips.</p>
                    </div>
                  ) : null}

                  {/* OUTSTATION RATE CONTAINER */}
                  {showOutstation ? (
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-2">
                      <div className="flex justify-between items-center pb-2 border-b border-white/5">
                        <span className="text-xs font-mono text-white/50 tracking-wider uppercase font-semibold">Outstation Use</span>
                        <span className="text-emerald-400 font-sans font-extrabold text-base sm:text-lg">{card.outstationRate.price}</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-white/85 font-sans">
                        <li className="flex items-center justify-between">
                          <span className="text-white/60">Rate per KM:</span>
                          <span className="font-semibold text-white">{card.outstationRate.price}</span>
                        </li>
                        <li className="flex items-center justify-between">
                          <span className="text-white/60">Daily Min Run:</span>
                          <span className="font-bold text-[#38BDF8]">{card.outstationRate.min_km}</span>
                        </li>
                        <li className="flex items-center justify-between">
                          <span className="text-white/60">Driver Allowance:</span>
                          <span className="font-semibold text-white">{card.outstationRate.driver_allowance}</span>
                        </li>
                      </ul>
                    </div>
                  ) : null}

                </div>

                {/* Book Action Block */}
                <div className="p-5 sm:p-6 pt-0 border-t border-white/5">
                  <button
                    id={`book-pricing-${card.id}`}
                    onClick={() => handleWhatsAppBook(card.name)}
                    className="w-full flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold font-sans py-3.5 px-4 rounded-xl text-xs sm:text-sm tracking-wide shadow-xl shadow-emerald-500/10 active:translate-y-0.5 transition-all border border-emerald-400"
                  >
                    <WhatsAppIcon size={14} className="text-white" />
                    <span>Book on WhatsApp</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ADDITIONAL CHARGES BAR */}
        <div className="mt-16 bg-gradient-to-r from-slate-900/80 via-[#071A35]/60 to-slate-900/80 border border-white/10 rounded-2xl p-6 sm:p-8">
          {/* Nepal/Bhutan International Toll & Taxes clause (as per request) */}
          <div className="mb-6 bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="flex items-start space-x-3">
              <Receipt className="text-[#38BDF8] mt-0.5" size={18} />
              <div>
                <h4 className="font-sans font-bold text-white text-sm sm:text-base">Nepal & Bhutan Route Clause</h4>
                <p className="text-white/60 font-sans text-xs sm:text-sm mt-1">
                  For international routes (Nepal / Bhutan), add <span className="text-[#38BDF8] font-semibold">₹1500</span> towards tolls + international taxes during quotation.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Receipt className="text-[#38BDF8]" size={20} />
                <h4 className="font-sans font-bold text-white text-base sm:text-lg">Additional Charge Clauses</h4>
              </div>
              <p className="text-white/60 font-sans text-xs sm:text-sm">
                To guarantee fully transparent quoting, please note the following variables are billed based on actual government receipts:
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full lg:w-auto">
              {[
                'Toll Tax Extra',
                'Parking Charges Extra',
                'MCD Charges Extra',
                'State Tax Extra (where applicable)'
              ].map((charge, i) => (
                <div key={i} className="bg-white/5 border border-white/5 rounded-xl px-4 py-2.5 flex items-center space-x-2">
                  <CheckCircle2 className="text-[#38BDF8] flex-shrink-0" size={12} />
                  <span className="text-xs font-semibold text-white/80 font-sans leading-none">{charge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

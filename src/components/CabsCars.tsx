import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Users, MapPin, Receipt, CheckCircle2, CarFront } from 'lucide-react';

const INNOVA_CRYSTA_IMAGE = 'https://static3.toyotabharat.com/images/showroom/innova-mmc/gallery04-646x405.webp';
const DZIRE_IMAGE = 'https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:d25a3965-3e92-433b-b274-079cab94dadb/as/Dzire_desk-Varient_2000x1171.png?width=2000&id=1&preferwebp=true';
const ERTIGA_IMAGE = 'https://www.marutisuzuki.com/adobe/assets/urn:aaid:aem:a5325af8-4b31-49ee-9b95-250dd840b0ef/as/Key-Visual_2000x1124.jpg?height=1124&width=2000&id=1&preferwebp=true';
const HYCROSS_IMAGE = 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80';
const ETIOS_IMAGE = 'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80';

import { getVehicleWhatsAppURL } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';

type PlaceType = 'DELHI' | 'ALL STATES' | 'LUXURY' | 'OUT STATION';

type CarCard = {
  id: string;
  vehicleLabel: string;
  image: string;
  groupHint?: string;
  delhiPrice?: string;
  delhiTax?: string;
  delhiDistanceHours?: string; // e.g. 80 KM ,8 HOURS
  delhiExtraKm?: string;
  delhiExtraHours?: string;
  nightCharge?: string;

  outstationPerKm?: string;
  outstationMinKm?: string;
  outstationDriverTa?: string;
  outstationMinClause?: string;
  outstationTax?: string;
  outstationPackage?: string;

  luxuryDelhiPrice?: string;
  luxuryDistanceHours?: string;
};

function normalizeVehicleLabel(v: string) {
  return v
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ' / ')
    .trim();
}

function parseCSVLine(line: string) {
  // Minimal CSV parser for this file: splits by commas but respects quotes.
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (ch === ',' && !inQuotes) {
      out.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

// We avoid runtime CSV loading; instead we encode the parsed data shape directly.
// CSV source: assets/cabs_cars.csv (created from your excel)
const CAR_CARDS: CarCard[] = [
  {
    id: 'innova-crysta',
    vehicleLabel: 'INNOVA CRYSTA',
    image: INNOVA_CRYSTA_IMAGE,
    groupHint: 'Premium sedan / SUV category',
    delhiPrice: '₹3200',
    delhiTax: 'MCD, Toll, State Tax, Parking',
    delhiDistanceHours: '80 km or 8 hours',
    delhiExtraKm: '₹25/km',
    delhiExtraHours: '₹300 per hour',
    nightCharge: '₹300',
    outstationPerKm: '₹25 per km',
    outstationMinKm: '250 km minimum',
    outstationDriverTa: '₹500 driver TA',
    outstationTax: 'State tax & all inclusive',
    outstationPackage: '₹8000 only 250 km all inclusive',
    outstationMinClause: '250 km min + state tax & all inclusive'
  },
  {
    id: 'ertiga',
    vehicleLabel: 'ERTIGA',
    image: ERTIGA_IMAGE,
    groupHint: 'Family MPV category',
    delhiPrice: '₹2500',
    delhiTax: 'MCD, Toll, State Tax, Parking',
    delhiDistanceHours: '80 km or 8 hours',
    delhiExtraKm: '₹20/km',
    delhiExtraHours: '₹200 per hour',
    nightCharge: '₹300',
    outstationPerKm: '₹22 per km',
    outstationMinKm: '250 km minimum',
    outstationDriverTa: '₹500 driver TA',
    outstationTax: 'State tax & all inclusive',
    outstationPackage: '₹7000 only 250 km all inclusive',
    outstationMinClause: '250 km min + state tax & all inclusive'
  },
  {
    id: 'dzire-syden-aura-extent',
    vehicleLabel: 'DZIRE / SYDEN / AURA / EXTENT',
    image: DZIRE_IMAGE,
    groupHint: 'Compact hatch & sedan category',
    delhiPrice: '₹1900',
    delhiTax: 'MCD, Toll, State Tax, Parking',
    delhiDistanceHours: '80 km or 8 hours',
    delhiExtraKm: '₹16/km',
    delhiExtraHours: '₹150 per hour',
    nightCharge: '₹300',
    outstationPerKm: '₹18 per km',
    outstationMinKm: '250 km minimum',
    outstationDriverTa: '₹500 driver TA',
    outstationTax: 'State tax & all inclusive',
    outstationPackage: '₹5500 only 250 km all inclusive',
    outstationMinClause: '250 km min + state tax & all inclusive'
  },
  {
    id: 'hycross',
    vehicleLabel: 'HYHCROSS (Luxury)',
    image: HYCROSS_IMAGE,
    groupHint: 'Luxury local Delhi category',
    luxuryDelhiPrice: '₹4200',
    delhiTax: 'MCD, Toll, State Tax, Parking',
    luxuryDistanceHours: '80 km or 8 hours',
    delhiExtraKm: '₹28/km',
    delhiExtraHours: '₹400 per hour',
    nightCharge: '₹300'
  },
  {
    id: 'etios-4-seater-car',
    vehicleLabel: 'ETIOS / 4 SEATER CAR (Luxury)',
    image: ETIOS_IMAGE,
    groupHint: 'Luxury local Delhi category',
    luxuryDelhiPrice: '₹3000',
    delhiTax: 'MCD, Toll, State Tax, Parking',
    luxuryDistanceHours: '80 km or 8 hours',
    delhiExtraKm: '₹25/km',
    delhiExtraHours: '₹300 per hour',
    nightCharge: '₹300'
  }
];

export const CabsCars: React.FC = () => {
  const [selectedId, setSelectedId] = useState(CAR_CARDS[0]?.id ?? '');

  const selected = useMemo(() => CAR_CARDS.find((c) => c.id === selectedId) ?? CAR_CARDS[0], [selectedId]);

  const handleWhatsAppBook = (vehicleName: string) => {
    window.open(getVehicleWhatsAppURL(vehicleName), '_blank');
  };

  return (
    <section
      id="cabs-cars"
      className="py-24 bg-[#051428] relative overflow-hidden text-white border-t border-white/5"
    >
      <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] left-[-10%] w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-[#38BDF8] text-xs font-mono tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase">
              Cabs & Cars
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight mt-4">
              Delhi Local + Outstation Packages
            </h2>
            <p className="text-white/60 font-sans font-light mt-3 text-base sm:text-lg">
              Transparent time & distance clauses based on your excel rates. Delhi pricing capped at <span className="text-[#38BDF8] font-semibold">8 hours OR 80 km</span>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5">
            {CAR_CARDS.map((card) => (
              <button
                key={card.id}
                onClick={() => setSelectedId(card.id)}
                className={`py-2 px-4 rounded-xl font-sans font-semibold text-xs tracking-wider uppercase transition-all duration-300 ${
                  selectedId === card.id
                    ? 'bg-[#38BDF8] text-[#071A35] shadow-lg shadow-[#38BDF8]/20'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {card.vehicleLabel.split('(')[0].trim().slice(0, 18)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-7 sm:p-10"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-[#38BDF8] font-mono text-xs tracking-wider uppercase font-bold">
                    <CarFront size={14} />
                    <span>Selected Car/ Cab</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold text-white mt-2">{selected.vehicleLabel}</h3>
                  {selected.groupHint && <p className="text-white/65 mt-2 text-sm sm:text-base">{selected.groupHint}</p>}
                </div>

                <div className="flex items-center gap-3 bg-[#071A35] border border-white/10 rounded-2xl px-4 py-3">
                  <Users className="text-[#38BDF8]" size={18} />
                  <div>
                    <div className="text-[10px] font-mono text-white/40 uppercase">Vehicle clause</div>
                    <div className="text-sm sm:text-base font-semibold text-white">
                      {selected.luxuryDistanceHours || selected.delhiDistanceHours || 'Delhi 8 hrs / 80 km'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-[28px] border border-white/10 bg-[#071A35] shadow-inner shadow-black/30">
                <div className="flex h-[19rem] sm:h-[22rem] w-full items-center justify-center bg-[#071A35] p-3 sm:p-5">
                  <img
                    src={selected.image}
                    alt={selected.vehicleLabel}
                    className="max-h-full max-w-full rounded-[20px] object-contain object-center drop-shadow-[0_18px_25px_rgba(0,0,0,0.32)]"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bg-[#071A35]/40 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-white/70 text-xs font-mono uppercase">
                    <MapPin size={14} className="text-[#38BDF8]" />
                    <span>Delhi Local</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-white/55 text-xs">Base</div>
                    <div className="text-emerald-300 font-extrabold text-lg sm:text-xl">
                      {selected.luxuryDelhiPrice ?? selected.delhiPrice ?? '—'}
                    </div>
                  </div>

                  <ul className="mt-3 space-y-2 text-xs text-white/85">
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Tax</span>
                      <span className="font-semibold text-white">{selected.delhiTax ?? '—'}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Max coverage</span>
                      <span className="font-semibold text-white">{selected.luxuryDistanceHours ?? selected.delhiDistanceHours ?? '80 km / 8 hours'}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Extra km</span>
                      <span className="font-semibold text-white">{selected.delhiExtraKm ?? '—'}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Extra hours</span>
                      <span className="font-semibold text-white">{selected.delhiExtraHours ?? '—'}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Night charges</span>
                      <span className="font-semibold text-white">{selected.nightCharge ?? '—'}</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-[#071A35]/40 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-white/70 text-xs font-mono uppercase">
                    <Receipt size={14} className="text-[#38BDF8]" />
                    <span>Outstation (All States)</span>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs text-white/85">
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Rate</span>
                      <span className="font-semibold text-white">{selected.outstationPerKm ?? '—'}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Min run</span>
                      <span className="font-semibold text-white">{selected.outstationMinKm ?? '—'}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Driver TA</span>
                      <span className="font-semibold text-white">{selected.outstationDriverTa ?? '—'}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Tax</span>
                      <span className="font-semibold text-white">{selected.outstationTax ?? '—'}</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-white/60">Package</span>
                      <span className="font-semibold text-[#38BDF8]">{selected.outstationPackage ?? '—'}</span>
                    </li>
                  </ul>

                  {selected.outstationMinClause && (
                    <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-4 text-[11px] text-white/60">
                      {selected.outstationMinClause}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle2 size={16} className="text-[#38BDF8]" />
                  <span>Booking terms from the Excel sheet</span>
                </div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/75">
                  <div className="bg-[#071A35]/50 border border-white/10 rounded-xl p-3">
                    <div className="text-white/50 uppercase font-mono tracking-wide mb-1">Vehicle</div>
                    <div className="font-semibold text-white">{selected.vehicleLabel}</div>
                  </div>
                  <div className="bg-[#071A35]/50 border border-white/10 rounded-xl p-3">
                    <div className="text-white/50 uppercase font-mono tracking-wide mb-1">Delhi cap</div>
                    <div className="font-semibold text-white">{selected.luxuryDistanceHours ?? selected.delhiDistanceHours ?? '80 km / 8 hours'}</div>
                  </div>
                  <div className="bg-[#071A35]/50 border border-white/10 rounded-xl p-3">
                    <div className="text-white/50 uppercase font-mono tracking-wide mb-1">Extra KM</div>
                    <div className="font-semibold text-white">{selected.delhiExtraKm ?? '—'}</div>
                  </div>
                  <div className="bg-[#071A35]/50 border border-white/10 rounded-xl p-3">
                    <div className="text-white/50 uppercase font-mono tracking-wide mb-1">Night charge</div>
                    <div className="font-semibold text-white">{selected.nightCharge ?? '—'}</div>
                  </div>
                </div>
                <p className="text-white/60 text-xs mt-4">
                  For Nepal/Bhutan, additional toll + international taxes are applied (₹1500 clause) during quoting.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
              <h4 className="text-xl font-sans font-bold">Book this car/cab</h4>
              <p className="text-white/60 text-sm mt-2">
                One click on WhatsApp for availability + exact itinerary quotation.
              </p>

              <button
                id="cabs-cars-book-btn"
                onClick={() => handleWhatsAppBook(selected.vehicleLabel)}
                className="mt-6 w-full flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-2xl border border-emerald-400 shadow-xl shadow-emerald-500/10 transition-all"
              >
                <WhatsAppIcon size={16} className="text-white" />
                <span>Book on WhatsApp</span>
              </button>

              <div className="mt-6 space-y-3">
                {[
                  'Delhi cap: max 8 hours OR 80 km',
                  'Extra km/hour billed as per clauses',
                  'Outstation quoted with min run & driver TA',
                ].map((t, i) => (
                  <div key={i} className="flex items-start space-x-3 bg-[#071A35]/40 border border-white/10 rounded-2xl p-4">
                    <CheckCircle2 size={16} className="text-[#38BDF8] mt-0.5 flex-shrink-0" />
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed">{t}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-[11px] text-white/40 font-mono">
                * Final billing may include government levies as applicable.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


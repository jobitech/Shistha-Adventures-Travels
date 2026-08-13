import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, MapPin, ClipboardCheck, Heading } from 'lucide-react';
import { getFormWhatsAppURL, BookingDetails } from '../utils';
import { WhatsAppIcon } from './WhatsAppIcon';

export const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState<BookingDetails>({
    name: '',
    phone: '',
    destination: '',
    date: '',
    vehicle: '12 Seater Luxury Tempo Traveller',
    travelers: '',
    requirements: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingDetails, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const vehicleOptions = [
    '12 Seater Luxury Tempo Traveller',
    '16 Seater Premium Tempo Traveller',
    '20 Seater Explorer Tempo Traveller',
    'Force Urbania Premium Luxury Cruise',
    'Custom Fleet (Multiple Vehicles)'
  ];

  const destinationOptions = [
    'Manali & Solang Valley (Himachal Pradesh)',
    'Srinagar & Gulmarg Paradise (Kashmir)',
    'Rishikesh & Mussoorie Quest (Uttarakhand)',
    'Jaipur & Udaipur Royal Loop (Rajasthan)',
    'Goa Coastal Exploration (Goa)',
    'Kasol & Kheerganga (Himachal Pradesh)',
    'Nepal (Kathmandu / Pokhara)',
    'Bhutan (Paro / Thimphu)',
    'Other Destination (Custom Path)'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookingDetails]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof BookingDetails, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid mobile number';
    }
    if (!formData.destination) newErrors.destination = 'Please choose a destination';
    if (!formData.date) newErrors.date = 'Travel start date is required';
    if (!formData.travelers) {
      newErrors.travelers = 'Please specify passenger count';
    } else if (Number(formData.travelers) < 1) {
      newErrors.travelers = 'Must be at least 1 traveler';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate minor premium UX verification delay
    setTimeout(() => {
      const whatsappURL = getFormWhatsAppURL(formData);
      window.open(whatsappURL, '_blank');
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <section
      id="booking"
      className="py-24 bg-[#071A35] relative overflow-hidden text-white"
    >
      {/* Decorative Orbs */}
      <div className="absolute top-[20%] left-[-15%] w-[550px] h-[550px] bg-sky-500/5 rounded-full blur-[145px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[550px] h-[550px] bg-indigo-500/5 rounded-full blur-[145px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Copy content & promotional trust guidelines */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-[#38BDF8] text-xs font-mono tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase">
                Direct Pricing No Brokerage
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight">
                Plan Your Journey In Seconds
              </h2>
              <p className="text-white/60 font-sans font-light leading-relaxed text-sm sm:text-base">
                Simply fill in your group travel requirements. Our trip planning team will draft a fully customized transparent quotation covering permits, driver bata, state taxes, and tolls.
              </p>
            </div>

            {/* Checklist items */}
            <div className="space-y-4 pt-4">
              {[
                { title: 'Zero Hidden Fees', desc: 'State permits, toll charges, and driver bata clearly itemized.' },
                { title: '100% Flexible Halts', desc: 'Plan custom food spots, clean restroom stops, or vista updates.' },
                { title: 'Guaranteed Clean Fleet', desc: 'Vehicles fully sanitized, TV operative, and sheets fresh.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3.5 bg-white/5 border border-white/5 p-4 rounded-2xl">
                  <span className="p-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-400/20 mt-0.5">
                    <ClipboardCheck size={16} />
                  </span>
                  <div>
                    <h4 className="font-sans font-bold text-white text-sm sm:text-base">{item.title}</h4>
                    <p className="text-white/55 font-sans text-xs sm:text-sm mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: High-converting interactive quotation questionnaire */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-md shadow-2xl relative">
              <div className="absolute top-4 right-6 hidden sm:flex items-center space-x-2 text-white/40 font-mono text-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>24/7 Live Operators</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-sans font-bold text-white tracking-tight mb-8">
                Request a Custom WhatsApp Quotation
              </h3>

              <form id="group-booking-form" onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name & Phone block */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="block text-xs font-mono font-medium tracking-wider text-white/60 uppercase">
                      Full Name *
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      placeholder="e.g. Rahul Verma"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full bg-[#071A35] border rounded-xl py-3 px-4 text-white font-sans text-sm outline-none transition-all ${
                        errors.name ? 'border-red-500/75 ring-1 ring-red-500/20' : 'border-white/10 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.name && <p className="text-[11px] font-sans text-red-400">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone-input" className="block text-xs font-mono font-medium tracking-wider text-white/60 uppercase">
                      WhatsApp/Phone *
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      name="phone"
                      placeholder="e.g. +91 96253 33109"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full bg-[#071A35] border rounded-xl py-3 px-4 text-white font-sans text-sm outline-none transition-all ${
                        errors.phone ? 'border-red-500/75 ring-1 ring-red-500/20' : 'border-white/10 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.phone && <p className="text-[11px] font-sans text-red-400">{errors.phone}</p>}
                  </div>
                </div>

                {/* Destination & Date block */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label htmlFor="dest-select" className="block text-xs font-mono font-medium tracking-wider text-white/60 uppercase">
                      Target Destination *
                    </label>
                    <select
                      id="dest-select"
                      name="destination"
                      value={formData.destination}
                      onChange={handleInputChange}
                      className={`w-full bg-[#071A35] border rounded-xl py-3 px-4 text-white/90 font-sans text-sm outline-none transition-all appearance-none ${
                        errors.destination ? 'border-red-500/75 index-ring' : 'border-white/10 focus:border-[#38BDF8]'
                      }`}
                    >
                      <option value="" disabled className="text-white/30 bg-[#071A35]">-- Select Destination --</option>
                      {destinationOptions.map((opt) => (
                        <option key={opt} value={opt} className="text-white bg-[#071A35]">
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.destination && <p className="text-[11px] font-sans text-red-400">{errors.destination}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="date-input" className="block text-xs font-mono font-medium tracking-wider text-white/60 uppercase">
                      Travel Date *
                    </label>
                    <input
                      id="date-input"
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className={`w-full bg-[#071A35] border rounded-xl py-3 px-4 text-white/90 font-sans text-sm outline-none transition-all min-h-[46px] ${
                        errors.date ? 'border-red-500/75' : 'border-white/10 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.date && <p className="text-[11px] font-sans text-red-400">{errors.date}</p>}
                  </div>
                </div>

                {/* Vehicle & Passenger count Block */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label htmlFor="vehicle-select" className="block text-xs font-mono font-medium tracking-wider text-white/60 uppercase">
                      Required Fleet Cruiser
                    </label>
                    <select
                      id="vehicle-select"
                      name="vehicle"
                      value={formData.vehicle}
                      onChange={handleInputChange}
                      className="w-full bg-[#071A35] border border-white/10 focus:border-[#38BDF8] rounded-xl py-3 px-4 text-white/90 font-sans text-sm outline-none transition-all appearance-none"
                    >
                      {vehicleOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#071A35] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="travelers-input" className="block text-xs font-mono font-medium tracking-wider text-white/60 uppercase">
                      Passenger Count *
                    </label>
                    <input
                      id="travelers-input"
                      type="number"
                      name="travelers"
                      placeholder="e.g. 15"
                      min="1"
                      value={formData.travelers}
                      onChange={handleInputChange}
                      className={`w-full bg-[#071A35] border rounded-xl py-3 px-4 text-white font-sans text-sm outline-none transition-all ${
                        errors.travelers ? 'border-red-500/75' : 'border-white/10 focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.travelers && <p className="text-[11px] font-sans text-red-400">{errors.travelers}</p>}
                  </div>
                </div>

                {/* Special requirements */}
                <div className="space-y-1.5">
                  <label htmlFor="notes-textarea" className="block text-xs font-mono font-medium tracking-wider text-white/60 uppercase">
                    Special Requirements (Optional)
                  </label>
                  <textarea
                    id="notes-textarea"
                    name="requirements"
                    rows={3}
                    placeholder="e.g. High recliners for senior parents, extra carrier hooks, child safety seat, Spiti road experience required..."
                    value={formData.requirements}
                    onChange={handleInputChange}
                    className="w-full bg-[#071A35] border border-white/10 focus:border-[#38BDF8] rounded-xl py-3 px-4 text-white font-sans text-sm outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-4">
                  <button
                    id="booking-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white py-4 px-8 rounded-2xl font-bold font-sans tracking-wide text-sm sm:text-base shadow-xl shadow-emerald-500/20 transition-all border border-emerald-400 flex items-center justify-center space-x-3 cursor-pointer select-none"
                  >
                    <WhatsAppIcon size={18} className="text-white" />
                    <span>{isSubmitting ? 'Formatting WhatsApp Message...' : 'Confirm & Open in WhatsApp'}</span>
                  </button>
                  <p className="text-center text-[10px] sm:text-xs text-white/40 font-mono mt-3">
                    Submitting opens WhatsApp client automatically with pre-filled details. No sign-ups.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

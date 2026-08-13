import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Send, CheckCircle2 } from 'lucide-react';

import { getGenericWhatsAppURL } from '../utils';

type Rating = 1 | 2 | 3 | 4 | 5;

export const FeedbackForm: React.FC = () => {
  const [rating, setRating] = useState<Rating>(5);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hello Shistha Adventures & Travels,\n\nFeedback Rating: ${rating}★\nName: ${name || 'Not provided'}\nMessage: ${message || 'Not provided'}\n\nThanks!`;
    const url = `https://wa.me/919625333109?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank');
    setSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mt-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-slate-900/70 via-[#071A35]/50 to-slate-900/70 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-[#38BDF8] text-xs font-mono tracking-[0.25em] bg-[#38BDF8]/10 px-4 py-1.5 rounded-full border border-[#38BDF8]/20 uppercase">
              Feedback Form
            </span>
            <h3 className="text-2xl sm:text-3xl font-sans font-bold text-white mt-4">
              Help other travelers with your rating
            </h3>
            <p className="text-white/60 text-sm sm:text-base mt-3">
              Rate your experience and send feedback via WhatsApp. (Opens WhatsApp with pre-filled details.)
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-[#38BDF8]">
              <Star size={16} className="text-[#38BDF8]" />
              <span className="text-xs font-mono uppercase font-bold tracking-widest text-white/60">Your current rating</span>
            </div>
            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => {
                const v = (i + 1) as Rating;
                const active = v <= rating;
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setRating(v)}
                    aria-label={`Set rating to ${v}`}
                    className="p-0.5 rounded"
                  >
                    <Star
                      size={18}
                      fill={active ? '#F59E0B' : 'transparent'}
                      className={active ? 'text-amber-500' : 'text-white/30'}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 space-y-1.5">
            <label className="block text-xs font-mono font-medium tracking-wider text-white/60 uppercase">
              Your Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#071A35] border border-white/10 focus:border-[#38BDF8] rounded-xl py-3 px-4 text-white text-sm outline-none"
              placeholder="e.g. Rahul"
              type="text"
            />
          </div>

          <div className="md:col-span-7 space-y-1.5">
            <label className="block text-xs font-mono font-medium tracking-wider text-white/60 uppercase">
              Your Feedback
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full bg-[#071A35] border border-white/10 focus:border-[#38BDF8] rounded-xl py-3 px-4 text-white text-sm outline-none resize-none"
              placeholder="Tell us what you liked (comfort, driver behavior, punctuality, cleanliness...)"
            />
          </div>

          <div className="md:col-span-12 flex items-center justify-between gap-4 pt-2">
            <div className="text-xs text-white/40 font-mono">
              {sent ? (
                <span className="inline-flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 size={14} /> Feedback opened in WhatsApp ✓
                </span>
              ) : (
                <span>By submitting, WhatsApp will open in a new tab.</span>
              )}
            </div>

            <button
              id="feedback-submit-btn"
              type="submit"
              className="flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-2xl border border-emerald-400 shadow-xl shadow-emerald-500/10 transition-all"
            >
              <Send size={16} />
              <span>Send Feedback</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};


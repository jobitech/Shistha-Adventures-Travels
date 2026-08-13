import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Pricing } from './components/Pricing';
import { ParallaxDivider } from './components/ParallaxDivider';
import { CabsCars } from './components/CabsCars';
import { FeedbackForm } from './components/FeedbackForm';
import { Destinations } from './components/Destinations';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { IndiaMap } from './components/IndiaMap';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { BookingForm } from './components/BookingForm';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollErtiga } from './components/ScrollErtiga';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

import img15 from '../assets/img15.png';
import img16 from '../assets/img16.png';

const parallax1 = img15;
const parallax2 = img16;

export default function App() {
  return (
    <div className="bg-[#071A35] min-h-screen text-white overflow-x-hidden selection:bg-[#38BDF8] selection:text-[#071A35]">
      {/* 1. Immersive Nav Header */}
      <Navbar />

      {/* 2. Panoramic Hero Scene with dynamic mountain parallax */}
      <Hero />

      {/* 3. Cabs & Cars Section */}
      {/* (Cab/Car section should come first) */}
      <CabsCars />


      {/* 3. Handcrafted Services Grid */}
      <Services />

      {/* 4. Transparent Vehicle Rates & Pricing Section */}
      <Pricing />

      {/* Parallax Divider 1: Transitioning to majestic peaks */}
      <ParallaxDivider 
        image={parallax1}
        tag="Mountain Peak Passage"
        title="Cruising Towards High Altitudes"
        subtitle="Cars & Cabs, Tempo Travellers, and Force Urbania for Manali, Srinagar, and Ladakh."
      />

      {/* 5. Picturesque Destinations Covered */}
      <Destinations />

      {/* 6. High-end Why Choose Us */}
      <WhyChooseUs />

      {/* 7. Scenic Travel Roadmap Journey Builder */}
      <HowItWorks />

      {/* Parallax Divider 2: Transitioning to security and maps */}
      <ParallaxDivider 
        image={parallax2}
        tag="Geographic Security"
        title="Vetted Drivers & GPS Safe Passages"
        subtitle="GPS tracking, safe drivers, and secure routes for every trip."
      />

      {/* 8. Interactive State Geographic Select Map */}
      <IndiaMap />

      {/* 9. Refined Pinterest Masonry Gallery */}
      <Gallery />

      {/* 10. Auto-scrolling Testimonials Loop */}
      <Testimonials />

      {/* 10.5 Feedback Form */}
      <FeedbackForm />

      {/* 11. Interactive Deep-linked WhatsApp Quote Form */}
      <BookingForm />

      {/* 12. Direct HQ Call & Details Module */}
      <Contact />

      {/* 13. Sitemapped Standard Legal Footer */}
      <Footer />

      {/* Interactive Floating Ertiga Cruiser Exploration Tracker */}
      <ScrollErtiga />

      {/* Floating 24/7 WhatsApp Assist Button */}
      <FloatingWhatsApp />
    </div>
  );
}

import { Vehicle, Service, Destination, Testimonial, GalleryItem, WhyChooseUsItem, RoadmapStep, MapRegion } from './types';

// Import all assets locally to avoid remote URL overhead.
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.avif';
import img3 from '../assets/img3.avif';
import img4 from '../assets/img4.avif';
import transportation from '../assets/transportation.png';
import img5 from '../assets/img5.png';
import img6 from '../assets/img6.jpg';
import img7 from '../assets/img7.png';
import img8 from '../assets/img8.png';
import img9 from '../assets/img9.avif';
import img10 from '../assets/img10.avif';
import img11 from '../assets/img11.avif';
import img12 from '../assets/img12.webp';
import img13 from '../assets/img13.jpg';
import img14 from '../assets/img14.webp';
import img15 from '../assets/img15.png';
import img16 from '../assets/img16.png';
import img17 from '../assets/img17.jpg';
import img18 from '../assets/img18.webp';
import img19 from '../assets/img19.avif';
import img20 from '../assets/img20.webp';
import img21 from '../assets/img21.jpg';
import img22 from '../assets/img22.jpg';
import img23 from '../assets/img23.png';
import img24 from '../assets/img24.webp';
import img25 from '../assets/img25.jpg';
import img26 from '../assets/img26.avif';
import img27 from '../assets/img27.avif';
import img28 from '../assets/img28.avif';
import img29 from '../assets/img29.avif';
import img31 from '../assets/img31.png';
import img32 from '../assets/img32.jpg';
import img33 from '../assets/img33.jpg';
import img34 from '../assets/img34.jpg';
import img35 from '../assets/img35.avif';
import img36 from '../assets/img36.jpg';

export const VEHICLES: Vehicle[] = [
  {
    id: 'tt-12',
    name: '12 Seater Luxury Tempo Traveller',
    type: 'traveller',
    capacity: 12,
    features: [
      'Ultra Deluxe Pushback Maharaja Seats (1x1 Layout)',
      'Individual Air Conditioning vents with controls',
      'Ambient LED Rooftop Lighting & Reading Lights',
      'High-Definition LED Smart TV with Music System',
      'Ample Boot Space for heavy luggage + overhead racks',
      'USB Charging Ports on every seat',
    ],
    highlights: [
      'Premium Maharaja Seating',
      'Advanced Air Suspension',
      'Surround Sound Audio',
      'On-Board Wi-Fi on demand'
    ],
    description: 'Perfect for intimate family vacations and premium corporate travels, offering executive seating where every passenger gets a high-backed maharaja reclining seat with absolute comfort.',
    image: img31,
  },
  {
    id: 'tt-16',
    name: '16 Seater Premium Tempo Traveller',
    type: 'traveller',
    capacity: 16,
    features: [
      'Spacious Deluxe Reclining Seats (2x1 Layout)',
      'Double Blowers powerful Multi-Zone AC Unit',
      'Premium Stereo system with USB, Aux & Bluetooth',
      'Ice Box & Ambient cabin temperature maintainer',
      'Elegant wooden floors & noise insulation',
      'GPS Live Tracking for safety assurance',
    ],
    highlights: [
      'Spacious 2x1 Recliner System',
      'Dual-zone AC comfort',
      'Night reading spot lamps',
      'High driver reliability'
    ],
    description: 'The sweet spot for medium-sized group travels, school trips, and pilgrimage tours. Combines generous seating with an incredibly smooth ride and exceptional fuel economy.',
    image: img6,
  },
  {
    id: 'tt-20',
    name: '20 Seater Explorer Tempo Traveller',
    type: 'traveller',
    capacity: 20,
    features: [
      'Executive Seating with comfort armrests',
      'High-Performance heavy-duty air conditioning',
      'Multi-color dynamic night roof mood-lighting',
      'Digital LED Screen with multiple entertainment inputs',
      'First-aid medical safety kit and fire extinguisher',
      'Extra-large modular carrier for backpacks & camping gear',
    ],
    highlights: [
      'Maximum Group Capacity',
      'Heavy duty mountaineering chassis',
      'Bluetooth entertainment panel',
      'Extensive Luggage Carrier'
    ],
    description: 'Specially tuned for heavy mountain road-trips, grand family excursions, and large adventure groups aiming to conquer the high-altitude passes of Himachal and Uttarakhand.',
    image: img32,
  },
  {
    id: 'urbania-luxury',
    name: 'Force Urbania Premium Luxury Cruise',
    type: 'urbania',
    capacity: 17,
    features: [
      'International styling with high aerodynamic shape',
      'Ergonomic luxury seats with segment-best legroom',
      'Panoramic side sealed glass windows for breathtaking vistas',
      'Dual airbags and anti-lock braking system (ABS+EBD)',
      'Super silent cabin with ultra-low NVH (Noise, Vibration)',
      'Individual AC ducts and quick action USB plug ports',
    ],
    highlights: [
      'Next-Gen Luxury Chassis',
      'Aircraft-style panoramic views',
      'Roll-over protection compliance',
      'Super-quiet luxury cabin'
    ],
    description: 'The absolute pinnacle of luxury group transportation in India. Force Urbania is styled with European benchmarks, delivering an extremely safe, whisper-quiet, and ultra-high premium riding feeling.',
    image: img10,
  },
];

export const SERVICES: Service[] = [
  {
    id: 'rental-tempo',
    title: 'Tempo Traveller Rentals',
    shortDesc: 'Premium 12, 16, and 20 seater fleet matching your party size and needs.',
    longDesc: 'From short weekend getaways to long expeditions across Ladakh or Spiti, our specialized Tempo Travellers are engineered for maximum comfort, fully fitted with air conditioning and sound systems.',
    image: transportation,
    iconName: 'Bus',
    category: 'Transportation',
  },
  {
    id: 'rental-urbania',
    title: 'Luxury Force Urbania Services',
    shortDesc: 'Experience aircraft-class space, views, and supreme safety on Indian roads.',
    longDesc: 'Our flagship Force Urbania rentals redefine road travel. Ideal for VIP guests, luxury wedding fleets, and corporate board outings that command the absolute best in class.',
    image: img8,
    iconName: 'Sparkles',
    category: 'Luxury Transportation',
  },
  {
    id: 'pkg-adventure',
    title: 'Adventure & Peak Packages',
    shortDesc: 'High-altitude treks, campfire gatherings, and tailored adrenaline rushes.',
    longDesc: 'Engineered for those wanting to explore the road less traveled. Includes camping equipment, expert drivers with mountain mastery, and fully customizable itineraries.',
    image: img11,
    iconName: 'Compass',
    category: 'Adventure',
  },
  {
    id: 'pkg-family',
    title: 'Comfortable Family Tours',
    shortDesc: 'Multi-generational vacation trips customized with senior and kid friendly stops.',
    longDesc: 'Relax while we take care of the heavy lifting. Safe, comfortable boarding steps, customizable halts, gentle driving guidelines, and luggage handlers at your command.',
    image: img12,
    iconName: 'Heart',
    category: 'Family Tour',
  },
  {
    id: 'pkg-corporate',
    title: 'Corporate Outings & Offsites',
    shortDesc: 'Punctual, fully-documented group commutes and multi-day retreats.',
    longDesc: 'Seamless coordination, billing with GST compatibility, live telemetry tracking, and executive style comfort to ensure team builders begin on a productive note.',
    image: img13,
    iconName: 'Briefcase',
    category: 'Corporate',
  },
  {
    id: 'pkg-academic',
    title: 'School & College Excursions',
    shortDesc: 'Authorized, high-safety group educational road trips and industrial visits.',
    longDesc: 'Fully compliant with student transport guidelines. Comes with dual point-of-contact safety monitors, emergency response toolkits, and highly respectful drivers.',
    image: img14,
    iconName: 'GraduationCap',
    category: 'Educational',
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'himachal',
    name: 'Manali & Solang Valley',
    state: 'Himachal Pradesh',
    duration: '5 Days / 4 Nights',
    highlights: ['Solang Valley adventure sport', 'Rohtang Pass high altitude peak', 'Old Manali cafes', 'Mall Road shopping spree'],
    image: img20,
    bestSeason: 'October to June',
    rating: 4.9,
  },
  {
    id: 'kashmir',
    name: 'Srinagar & Gulmarg Paradise',
    state: 'Kashmir',
    duration: '6 Days / 5 Nights',
    highlights: ['Dal Lake Shikara experience', 'Gulmarg Gondola cable ride', 'Pahalgam Betaab valley', 'Mughal Gardens walk'],
    image: img34,
    bestSeason: 'March to October / Dec to Feb (Snow)',
    rating: 5.0,
  },
  {
    id: 'uttarakhand',
    name: 'Rishikesh & Mussoorie Quest',
    state: 'Uttarakhand',
    duration: '4 Days / 3 Nights',
    highlights: ['Ganges Whitewater Rafting', 'Giant Bungee jump thrills', 'Kempty Falls Mussoorie', 'Ganga Aarti visual devotion'],
    image: img33,
    bestSeason: 'September to June',
    rating: 4.8,
  },
  {
    id: 'rajasthan',
    name: 'Jaipur & Udaipur Royal Loop',
    state: 'Rajasthan',
    duration: '7 Days / 6 Nights',
    highlights: ['Amber Fort elephant corridor', 'Udaipur Pichola lake cruise', 'Desert safari camp overnight', 'Traditional puppet visual shows'],
    image: img17,
    bestSeason: 'October to March',
    rating: 4.7,
  },
  {
    id: 'goa',
    name: 'Goa Coastal Exploration',
    state: 'Goa',
    duration: '4 Days / 3 Nights',
    highlights: ['Calangute beach water gliders', 'Old Goa vintage churches', 'Dudhsagar waterfall trek', 'South Goa silent beach cabins'],
    image: img35,
    bestSeason: 'November to February',
    rating: 4.8,
  },
  {
    id: 'kasol',
    name: 'Kasol & Kheerganga trek',
    state: 'Himachal Pradesh',
    duration: '4 Days / 3 Nights',
    highlights: ['Kheerganga hot water springs', 'Parvati River banks', 'Malana lifestyle tour', 'Scenic forest camping sites'],
    image: img36,
    bestSeason: 'April to November',
    rating: 4.9,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aditya Vardhan',
    role: 'Corporate Tech Lead (NCR)',
    rating: 5,
    review: 'Booked the Force Urbania for our annual leadership offsite to Mussoorie. The ride quality was absolutely aircraft level—zero tiredness even after a 7-hour journey. Shistha Travels is officially our permanent group travel partner!',
    avatar: img29,
  },
  {
    id: 't2',
    name: 'Priyanka Sharma',
    role: 'Dehradun Family Reunion',
    rating: 5,
    review: 'My grandmothers back support is of highest importance. Shistha travels provided a 12 Seater Tempo Traveller with ultimate maharaja recliners. She felt absolutely zero jerking across the winding roads of Shimla. Phenomenal support!',
    avatar: img29,
  },

  {
    id: 't3',
    name: 'Rohan Deshmukh',
    role: 'Adventure Group Leader (Mumbai)',
    rating: 5,
    review: 'Our group of 15 went for trekking packages in Spiti. Safe mountain-tuned Tempo, dynamic audio system, and a driver who could navigate icy tracks like a legend. Incredible rates and continuous WhatsApp updates.',
    avatar: img27,
  },
  {
    id: 't4',
    name: 'Meenakshi Iyer',
    role: 'Global Travel Vlogger',
    rating: 5,
    review: 'Impeccable cleanness in the vehicle! The seats were fully sanitized, sheets were fresh, TV was operating properly, and the high-roof layout gave luxurious headspace. Highest level of professionalism on Indian roads.',
    avatar: img28,
  }
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'fleet',
    title: 'Modern Luxury Fleet',
    description: 'Immaculately maintained Latest Model Tempo Travellers & Force Urbania cruisers. Equipped with Smart TV entertainment and premium Maharaja reclining leather seats.',
    iconName: 'Bus',
  },
  {
    id: 'security',
    title: 'Safety First Culture',
    description: 'All vehicles strictly include dual airbags, ABS braking system, active GPS tracking, and comprehensive fire response toolkits.',
    iconName: 'Shield',
  },
  {
    id: 'captains',
    title: 'Expert Mountain Captains',
    description: 'Our licensed drivers possess a minimum of 10+ years of active experience across tight Himalayan curves, ghats, and heavy highway schedules.',
    iconName: 'Compass',
  },
  {
    id: 'tailored',
    title: '100% Customized Trips',
    description: 'Plan custom overnight halts, scenic route detours, child-friendly food stops, or custom adventure camp overlays. Your route, your speed.',
    iconName: 'Settings',
  },
  {
    id: 'panindia',
    title: 'Pan India Travel Permits',
    description: 'Hassle-free interstate permits, state taxes, toll clearing, and comprehensive documentation fully managed in advance for smooth crossings.',
    iconName: 'Map',
  },
  {
    id: 'support',
    title: 'Instant WhatsApp Support',
    description: 'No waiting lines or automated robocalls. Connect directly with our operational commanders on WhatsApp with live average response time under 3 minutes.',
    iconName: 'PhoneCall',
  }
];

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    step: 1,
    title: 'Choose Destination & Fleet',
    description: 'Browse our world-class vehicle sizes or decide details of your dream India holiday destination.',
    iconName: 'Search',
  },
  {
    step: 2,
    title: 'Inquire on WhatsApp',
    description: 'With a single click, send us pre-filled traveler requests directly. No signups or rigid payment frames.',
    iconName: 'MessageSquareText',
  },
  {
    step: 3,
    title: 'Obtain Custom Quotation',
    description: 'Our travel wizard sends you complete clear quotes covering driver bata, toll taxes, and State permit variables.',
    iconName: 'ReceiptText',
  },
  {
    step: 4,
    title: 'Secure the Booking',
    description: 'A simple token advance via Google Pay, PhonePe or Bank Transfer locks your clean vehicle for the dates requested.',
    iconName: 'CheckCircle2',
  },
  {
    step: 5,
    title: 'Your Adventure Begins!',
    description: 'Professional vehicle with a highly disciplined driver arrives directly at your doorstep right on schedule.',
    iconName: 'SparklingRoad',
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Luxury Force Urbania Premium Cruise',
    category: 'vehicle',
    image: img17,
  },
  {
    id: 'g2',
    title: 'Himalayan High Altitude Pass Drive',
    category: 'mountain',
    image: img18,
  },
  {
    id: 'g3',
    title: 'Adventure Luxury Campfire Evening',
    category: 'camping',
    image: img19,
  },
  {
    id: 'g4',
    title: 'Elite Group Photo - Rohtang Pass',
    category: 'group',
    image: img20,
  },
  {
    id: 'g5',
    title: 'Urbania Premium Leather Captain Seating',
    category: 'vehicle',
    image: img21,
  },
  {
    id: 'g6',
    title: 'Touring the Bridges of Ladakh Valley',
    category: 'mountain',
    image: img22,
  },
  {
    id: 'g7',
    title: 'Srinagar Dal Lake Floating Paradise',
    category: 'mountain',
    image: img23,
  },
  {
    id: 'g8',
    title: 'Vibrant Culture & Spice Markets',
    category: 'group',
    image: img24,
  }
];

export const MAP_REGIONS: MapRegion[] = [
  {
    id: 'north',
    name: 'Majestic Himalayan North',
    coordinates: { x: 30, y: 22 },
    destinations: ['Manali', 'Shimla', 'Kashmir', 'Leh Ladakh', 'Rishikesh', 'Mussoorie'],
    description: 'Thundering rivers, legendary mountain passes, high alt camping, and spiritual Ganga Aarti rituals.',
    category: 'Mountains & Adventure'
  },
  {
    id: 'west',
    name: 'Royal Heritage West',
    coordinates: { x: 18, y: 45 },
    destinations: ['Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer Desert Dunes'],
    description: 'Splendid palaces, shimmering lakes, desert camel rides, and colorful traditional folk festivals.',
    category: 'Heritage & Royalty'
  },
  {
    id: 'south',
    name: 'Tropical Coastal South',
    coordinates: { x: 32, y: 78 },
    destinations: ['Goa Beaches', 'Gokarna Coastal Walk', 'Kerala Backwaters', 'Ooty Hills'],
    description: 'Golden sandy beaches, tranquil houseboat cruises, lush green spice terraces, and ocean seafood.',
    category: 'Beaches & Relaxation'
  },
  {
    id: 'central',
    name: 'Historic Central India',
    coordinates: { x: 42, y: 55 },
    destinations: ['Taj Mahal Agra', 'Khajuraho temples', 'Kanha Tiger Reserve'],
    description: 'Wonders of the world, ancient rock sculptures, pristine jungles, and royal wildlife safaris.',
    category: 'Wildlife & Culture'
  }
];

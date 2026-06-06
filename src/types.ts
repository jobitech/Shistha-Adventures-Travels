export interface Vehicle {
  id: string;
  name: string;
  type: 'traveller' | 'urbania';
  capacity: number; // e.g. 12, 16, 20
  features: string[];
  highlights: string[];
  description: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  iconName: string; // Dynamic icon rendering name
  category: string;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  duration: string;
  highlights: string[];
  image: string;
  bestSeason: string;
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  review: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'vehicle' | 'mountain' | 'camping' | 'group';
  image: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  iconName: string;
}

export interface MapRegion {
  id: string;
  name: string;
  coordinates: { x: number; y: number }; // Percentage coords on interactive map
  destinations: string[];
  description: string;
  category: string;
}

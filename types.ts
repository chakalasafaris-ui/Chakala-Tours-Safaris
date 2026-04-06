import { LucideIcon } from 'lucide-react';

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  highlights: string[];
  images?: string[];
}

export interface ItineraryDay {
  day: string;
  title: string;
  activities: string[];
  accommodation?: string;
  note?: string;
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  price: string;
  images: string[];
  location: string;
  rating: number;
  detailedItinerary?: {
    subtitle?: string;
    days: ItineraryDay[];
    highlightsTitle?: string; // Customizable title for the highlights section
    highlights?: string[]; 
    inclusions: string[];
    exclusions: string[];
  };
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}
export type LocationCategory = 'in_tenuta' | 'nei_dintorni_vicini' | 'gita_giornata';

export type ExperienceVibe = 'relax' | 'avventura' | 'food' | 'cultura';

export type TimeOfDay = 'mattina' | 'pomeriggio' | 'sera';

export interface Experience {
  id: string;
  title: string;
  subtitle: string;
  category: LocationCategory;
  vibe: ExperienceVibe[];
  timeOfDay: TimeOfDay[];
  distanceKm: number;
  driveTimeMinutes: number;
  locationName: string;
  description: string;
  highlights: string[];
  photoUrl: string;
  practicalTips: string;
  requiresCar: boolean;
  recommendedGear?: string;
  bookingInfo?: string;
  googleMapsQuery: string;
  featured?: boolean;
}

export interface DayItineraryStep {
  timeSlot: string;
  title: string;
  location: string;
  description: string;
  gearNeeded?: string;
  proTip: string;
  photoUrl?: string;
  experienceId?: string;
}

export interface DayItinerary {
  dayNumber: number;
  title: string;
  tagline: string;
  theme: string;
  steps: DayItineraryStep[];
}

export interface FlavorProduct {
  id: string;
  name: string;
  category: 'piatto' | 'prodotto' | 'bevanda';
  description: string;
  origin: string;
  iconName: string;
}

export type LocationCategory = 'in_tenuta' | 'entro_15_min' | 'entro_30_min';

export type ExperienceTimeSlot = 'giorno' | 'tramonto' | 'sera' | 'tutto_il_giorno';

export type ExperienceType = 'tenuta_sport' | 'mare_calette' | 'ristoranti_aperitivi' | 'cultura_natura';

export interface Spot {
  id: string;
  title: string;
  subtitle: string;
  category: LocationCategory;
  type: ExperienceType;
  timeSlot: ExperienceTimeSlot[];
  distanceKm: number;
  driveTimeMinutes: number;
  town: string;
  description: string;
  mustDoOrEat: string[];
  recommendedVenueOrDish?: string;
  curiosityHistory?: string;
  bestTime?: string;
  parkingTips?: string;
  photoUrl?: string; // from selected photos
  practicalTips?: string;
  priceLevel?: '€' | '€€' | '€€€';
  googleMapsQuery: string;
  hasCarRequired: boolean;
  featured?: boolean;
}

export interface DayPlanSlot {
  period: string;
  timeRange: string;
  title: string;
  spotName: string;
  townAndDistance: string;
  description: string;
  whatToOrderOrDo: string;
  curiosityOrDeepDive?: string;
  photoUrl?: string;
  mapsQuery: string;
}

export interface FullDayPlan {
  id: string;
  name: string;
  tagline: string;
  targetVibe: string;
  totalKmEstimate: number;
  badge: string;
  coverPhoto: string;
  slots: DayPlanSlot[];
}

export interface SelectedPhoto {
  id: string;
  url: string;
  caption: string;
  tag: string;
  deepDescription?: string;
}

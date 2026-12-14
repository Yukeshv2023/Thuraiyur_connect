export type Language = 'en' | 'ta';

export type ModerationStatus = 'pending' | 'approved' | 'rejected';

export type JobCategory = 'company' | 'part-time' | 'freshers' | 'daily-wage';
export type BusinessCategory =
  | 'grocery'
  | 'textile'
  | 'restaurant'
  | 'mobile'
  | 'electrical'
  | 'medical'
  | 'hardware'
  | 'salon'
  | 'school'
  | 'taxi';
export type ServiceSkill =
  | 'electrician'
  | 'plumber'
  | 'mechanic'
  | 'ac-repair'
  | 'carpenter'
  | 'home-cleaning'
  | 'computer-service'
  | 'vehicle-repair'
  | 'car-taxi';
export type ListingType = 'marketplace' | 'rental' | 'lost-found';
export type TownUpdateCategory = 'bus' | 'news' | 'festival' | 'education' | 'scheme' | 'alert';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phone?: string;
  village_area: string;
  photoURL?: string;
  savedListingIds: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface JobItem {
  id: string;
  title: string;
  company: string;
  category: JobCategory;
  location: string;
  village_area: string;
  salary: string;
  jobType: string;
  description: string;
  contactPhone: string;
  whatsappNumber: string;
  authorId: string;
  authorName: string;
  status: ModerationStatus;
  is_verified: boolean;
  is_featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  source?: 'firestore' | 'curated';
}

export interface BusinessItem {
  id: string;
  name: string;
  category: BusinessCategory;
  address: string;
  village_area: string;
  openHour: number;
  closeHour: number;
  hoursLabel: string;
  rating: number;
  reviewCount: number;
  description: string;
  contactPhone: string;
  whatsappNumber: string;
  mapsQuery: string;
  authorId: string;
  status: ModerationStatus;
  is_verified: boolean;
  is_featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  source?: 'firestore' | 'curated';
}

export interface ServiceProviderItem {
  id: string;
  name: string;
  skill: ServiceSkill;
  serviceArea: string;
  village_area: string;
  experienceYears: number;
  workingHours: string;
  description: string;
  contactPhone: string;
  whatsappNumber: string;
  authorId: string;
  status: ModerationStatus;
  is_verified: boolean;
  is_featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  source?: 'firestore' | 'curated';
}

export interface ClassifiedListing {
  id: string;
  listingType: ListingType;
  subCategory: string;
  title: string;
  description: string;
  price: number;
  deposit: number;
  condition: string;
  location: string;
  village_area: string;
  contactPhone: string;
  whatsappNumber: string;
  imageUrl: string;
  authorId: string;
  authorName: string;
  status: ModerationStatus;
  is_verified: boolean;
  is_featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  source?: 'firestore' | 'curated';
}

export interface TownUpdateItem {
  id: string;
  category: TownUpdateCategory;
  title: string;
  titleTa: string;
  summary: string;
  summaryTa: string;
  routeOrLocation: string;
  timingInfo: string;
  village_area: string;
  authorId: string;
  status: ModerationStatus;
  is_verified: boolean;
  is_featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  source?: 'firestore' | 'curated';
}

export interface EmergencyContact {
  id: string;
  category: 'hospital' | 'ambulance' | 'police' | 'fire' | 'eb' | 'municipality' | 'pharmacy';
  name: string;
  nameTa: string;
  phone: string;
  altPhone?: string;
  address: string;
  availability: string;
  availabilityTa: string;
  isPriority?: boolean;
}

export type BusOperatorType = 'govt-tnstc' | 'govt-setc' | 'private';
export type BusCorridor =
  | 'trichy'
  | 'perambalur'
  | 'musiri-namakkal'
  | 'attur-salem'
  | 'pachaimalai-local'
  | 'long-distance';

export interface BusScheduleItem {
  id: string;
  operatorType: BusOperatorType;
  operatorName: string;
  operatorNameTa: string;
  routeTitle: string;
  routeTitleTa: string;
  corridor: BusCorridor;
  via: string;
  viaTa: string;
  platform: string;
  timings: string;
  frequency: string;
  frequencyTa: string;
  busType: string;
}

export const THURAIYUR_AREAS = [
  'Thuraiyur Town',
  'Trichy Road',
  'Perambalur Road',
  'Attur Road',
  'Musiri Road',
  'Thuraiyur Bus Stand',
  'Perumal Malai',
  'Koolipatti',
  'Pachaimalai Foothills',
  'Uppiliyapuram',
  'Sobanapuram',
  'Sengattupatti',
  'Kottathur',
  'Thammampatti Road',
] as const;

/** Verbatim schema constraints synchronized with firebase-blueprint.json & firestore.rules */
export const SCHEMA_LIMITS = {
  PHONE_REGEX: /^[0-9+\-\s]{10,15}$/,
  WHATSAPP_REGEX: /^[0-9]{10,12}$/,
  TITLE_MAX: 120,
  LISTING_TITLE_MAX: 140,
  UPDATE_TITLE_MAX: 160,
  COMPANY_MAX: 120,
  LOCATION_MAX: 120,
  ADDRESS_MAX: 220,
  VILLAGE_MAX: 80,
  SALARY_MAX: 60,
  DESC_MAX: 1500,
  SHORT_DESC_MAX: 1000,
  IMAGE_URL_MAX: 500,
  SAVED_IDS_MAX: 50,
} as const;

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  subTagline: string;
  description: string;
  url: string;
  phone: string;
  phoneRaw: string;
  email: string;
  instagram: string;
  instagramHandle: string;
  city: string;
  country: string;
  address: string;
  foundedYear: number;
  annualCommissionsLimit: number;
}

export interface NavItem {
  title: string;
  href: string;
  badge?: string;
  description?: string;
}

export interface StatItem {
  label: string;
  value: string;
  targetNumber?: number;
  suffix?: string;
}

export interface Testimonial {
  id: string;
  couple: string;
  location: string;
  date: string;
  quote: string;
  service: string;
  filmFormat?: string;
  avatarUrl?: string;
}

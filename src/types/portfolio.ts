export type PortfolioCategory =
  | "all"
  | "dugun-filmleri"
  | "gelin-editorial"
  | "destination"
  | "analog-35mm";

export interface PortfolioCategoryMeta {
  id: PortfolioCategory;
  label: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  couple: string;
  location: string;
  venue?: string;
  date: string;
  category: PortfolioCategory[];
  coverImage: string;
  aspectRatio: "16:9" | "4:5" | "16:10" | "2.39:1";
  columnSpan: "full" | "wide" | "compact" | "normal"; // layout control
  featured: boolean;
  tag: string;
  duration?: string; // e.g. "04:18 Teaser"
  format: string; // e.g. "4K Anamorphic & 35mm Portra"
  soundscape?: string; // e.g. "Stereo Soundscape"
  videoEmbedUrl?: string;
  description: string;
  gallery: {
    url: string;
    caption?: string;
    aspectRatio?: string;
  }[];
  details?: {
    director?: string;
    cameraMaster?: string;
    filmStock?: string;
    musicTrack?: string;
    colorGrade?: string;
  };
  clientQuote?: {
    text: string;
    author: string;
  };
}

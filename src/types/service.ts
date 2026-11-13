export interface ServiceFeature {
  title: string;
  description?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  isSignature?: boolean;
  deliveryTime: string;
  deliverables: string[];
  features: string[];
  iconName?: string;
  coverImage: string;
  pricingNote?: string;
  idealFor: string;
  processSteps: {
    number: string;
    title: string;
    description: string;
  }[];
}

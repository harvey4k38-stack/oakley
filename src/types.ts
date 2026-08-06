export type PageId = 
  | 'home'
  | 'about'
  | 'services'
  | 'service-detail'
  | 'gallery'
  | 'before-after'
  | 'testimonials'
  | 'areas-we-cover'
  | 'area-detail'
  | 'faq'
  | 'blog'
  | 'blog-detail'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Tree Surgery' | 'Hedge Care' | 'Garden Care';
  heroImage: string;
  galleryImages: string[];
  benefits: string[];
  whatsIncluded: string[];
  processSteps: { step: number; title: string; description: string }[];
  faqs?: { question: string; answer: string }[];
  priceGuide?: string;
  isPopular?: boolean;
}

export interface BeforeAfterProject {
  id: string;
  title: string;
  serviceCategory: string;
  location: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  duration: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  serviceType: string;
  content: string;
  verified: boolean;
  avatar?: string;
}

export interface TownCoverage {
  slug: string;
  name: string;
  postcode: string;
  distanceFromBase: string;
  description: string;
  popularServices: string[];
  highlights: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  heroImage: string;
  excerpt: string;
  content: string;
  tags: string[];
}

export interface QuoteFormData {
  serviceType: string;
  treeSize?: string;
  urgency: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  postcode: string;
  preferredContact: 'Phone' | 'Email' | 'WhatsApp';
  preferredDate?: string;
  message: string;
  photosUploaded: string[];
}

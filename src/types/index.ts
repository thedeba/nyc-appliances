export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  name: string;
  title: string;
  description: string;
  iconName: string;
  image?: string;
  color?: string;
  tagline: string;
  longDescription: string;
  commonProblems: string[];
  benefits: string[];
  faqs: ServiceFAQ[];
}

export interface BoroughData {
  slug: string;
  name: string;
  title: string;
  description: string;
  tagline: string;
  image?: string;
  longDescription: string;
  zipCodes: string[];
  localTechName: string;
  landmarks: string[];
}

export interface BrandData {
  slug: string;
  name: string;
  title: string;
  description: string;
  tagline: string;
  longDescription: string;
  commonIssues: string[];
  repairsOffered: string[];
  localExpertName: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
}

export interface BusinessSettings {
  name: string;
  phone: string;
  phoneLink: string;
  email: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  priceRange: string;
  latitude: string;
  longitude: string;
}

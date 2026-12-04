export type LanguageCode = 'en' | 'hi' | 'hinglish';

export type LanguageMode = LanguageCode | 'auto';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'gallery'
  | 'contact'
  | 'privacy'
  | 'terms';

export type ServiceCategoryId =
  | 'social'
  | 'content'
  | 'web'
  | 'automation'
  | 'seo';

export interface LocalizedText {
  en: string;
  hi: string;
  hinglish: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
  hinglish: string[];
}

export interface ServiceItem {
  id: ServiceCategoryId;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  outcome: LocalizedText;
  deliverables: LocalizedList;
  featuredTools?: LocalizedList;
}

export interface PortfolioProject {
  id: string;
  category: ServiceCategoryId;
  clientType: LocalizedText;
  title: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  metricValue: string;
  metricLabel: LocalizedText;
  secondaryMetric: LocalizedText;
  deliverables: LocalizedList;
  imageUrl?: string;
}

export interface GalleryItem {
  id: string;
  category: 'brand' | 'social' | 'web' | 'studio';
  title: LocalizedText;
  caption: LocalizedText;
  imageUrl?: string;
  palette?: string[];
  formatLabel: LocalizedText;
}

export interface BlogArticle {
  id: string;
  category: LocalizedText;
  readTime: LocalizedText;
  date: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedList;
  relatedService: ServiceCategoryId;
  imageUrl?: string;
}

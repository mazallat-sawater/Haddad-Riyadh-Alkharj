
export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  ogImage: string;
  ogType: "website" | "article";
  structuredData?: object | null;
  faqSchema?: object | null;
  breadcrumbSchema?: object | null;
  articleSchema?: object | null;
  localBusinessSchema?: object | null;
}

export interface PageSEO {
  [key: string]: SEOConfig;
}

export interface KeywordResearch {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  searchVolume?: number;
  competition?: "low" | "medium" | "high";
  intent?: string;
  targetRegions?: readonly string[];
}

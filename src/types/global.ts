export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  url?: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
}

export interface HeroSectionProps {
  name: string
  headline: string
  subheadline: string
  imageUrl: string
  imageAlt: string
  quote: string
  quoteAuthor: string
  children: React.ReactNode
}
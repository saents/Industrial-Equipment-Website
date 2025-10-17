/**
 * Product interface representing electrical equipment items
 */
export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  logo?: string;
  category: string;
  price?: string;
  inStock?: boolean;
}

/**
 * Product category with hierarchical structure
 */
export interface ProductCategory {
  id: string;
  title: string;
  children?: ProductCategory[];
}

/**
 * News/Event item interface
 */
export interface NewsItem {
  id: string;
  title: string;
  description: string;
  image: string;
  logo?: string;
  date?: string;
  type: "news" | "event";
}

/**
 * Navigation item interface
 */
export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
}

/**
 * Hero banner button interface
 */
export interface HeroButton {
  id: string;
  label: string;
  href: string;
  icon?: string;
}

/**
 * Search configuration interface
 */
export interface SearchConfig {
  placeholder: string;
  onSearch: (query: string) => void;
}

/**
 * Component props interfaces
 */
export interface HeaderProps {
  searchConfig: SearchConfig;
  navItems?: NavItem[];
  onMenuToggle?: () => void;
}

export interface HeroBannerProps {
  title: string;
  backgroundImage: string;
  buttons: HeroButton[];
}

export interface NewsSectionProps {
  title: string;
  items: NewsItem[];
}

export interface ProductsSectionProps {
  title: string;
  searchConfig: SearchConfig;
  categories: ProductCategory[];
}

export interface FooterProps {
  copyright: string;
  disclaimer: string;
}

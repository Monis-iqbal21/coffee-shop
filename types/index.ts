export interface NavLink {
  label: string;
  href: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  origin: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  size: "sm" | "md" | "lg" | "tall" | "wide";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface ProcessStep {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}

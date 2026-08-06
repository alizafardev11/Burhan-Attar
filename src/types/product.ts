export type ProductCategory = "caps" | "attar" | "perfumes" | "rumal" | "shawls";

export interface ProductVariant {
  name: string;
  options: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  features: string[];
  specifications: Record<string, string>;
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  variants?: ProductVariant[];
  tags?: string[];
  material?: string;
  volume?: string;
  origin?: string;
}

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  image: string;
  productCount: number;
  tagline: string;
}

export interface FAQItem {
  id: string;
  category: "Ordering & WhatsApp" | "Cash on Delivery" | "Shipping & Delivery" | "Product Quality & Authenticity";
  question: string;
  answer: string;
}

export interface WhatsAppOrderDetails {
  productName: string;
  quantity: number;
  price: number;
  selectedVariant?: string;
  customerName: string;
  customerPhone: string;
  city: string;
  address: string;
}

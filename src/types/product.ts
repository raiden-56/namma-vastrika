export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface ProductSize {
  label: string;
  inStock: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  helpful: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  comparePrice?: number;
  discount?: number;
  currency: string;
  images: string[];
  thumbnail: string;
  hoverImage?: string;
  category: string;
  categorySlug: string;
  fabric: string;
  occasion: string;
  colors: ProductColor[];
  sizes: ProductSize[];
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
  description: string;
  shortDescription: string;
  features: string[];
  specifications: Record<string, string>;
  tags: string[];
  sku: string;
  stock: number;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  weight: string;
  length: string;
  careInstructions: string[];
  shippingInfo: {
    freeShipping: boolean;
    estimatedDays: number;
    expressAvailable: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

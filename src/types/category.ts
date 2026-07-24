export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  hoverImage?: string;
  productCount: number;
  parentId?: string;
  featured: boolean;
  order: number;
}

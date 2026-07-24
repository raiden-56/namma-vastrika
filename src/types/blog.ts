export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  postCount: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: BlogCategory;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  tags: string[];
  publishedAt: string;
  readTime: number;
  featured: boolean;
}

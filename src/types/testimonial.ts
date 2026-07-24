export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  location: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  productBought?: string;
}

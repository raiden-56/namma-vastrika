import MainLayout from '@/components/layout/MainLayout';
import {
  HeroBanner,
  ShopByCategory,
  BestSellers,
  FeaturedCollections,
  NewArrivals,
  WhyChooseUs,
  Testimonials,
  Newsletter,
} from '@/components/sections';

export default function Home() {
  return (
    <MainLayout>
      <HeroBanner />
      <ShopByCategory />
      <BestSellers />
      <FeaturedCollections />
      <NewArrivals />
      <WhyChooseUs />
      <Testimonials />
      <Newsletter />
    </MainLayout>
  );
}

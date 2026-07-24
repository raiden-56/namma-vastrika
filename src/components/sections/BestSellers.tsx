'use client';

import { Box, Container } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { SectionHeader } from '@/components/common';
import { ProductCard } from '@/components/product';
import { products } from '@/data/products';

export default function BestSellers() {
  const bestSellers = products.filter((p) => p.isBestSeller);

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.beige' }}>
      <Container maxWidth="xl">
        <SectionHeader
          title="Best Sellers"
          subtitle="Our most loved sarees, handpicked by thousands of happy customers"
        />
        <Box sx={{ mx: -1.5 }}>
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            spaceBetween={24}
            slidesPerView={1.5}
            breakpoints={{
              600: { slidesPerView: 2.5 },
              900: { slidesPerView: 3 },
              1200: { slidesPerView: 4 },
            }}
            style={{ padding: '0 12px 40px' }}
          >
            {bestSellers.map((product) => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Container>
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: #8B1A1A !important;
          background: white !important;
          width: 44px !important;
          height: 44px !important;
          border-radius: 50% !important;
          box-shadow: 0 2px 12px rgba(0,0,0,0.1) !important;
        }
        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 16px !important;
        }
      `}</style>
    </Box>
  );
}

'use client';

import { Box, Container, Typography, Rating, alpha, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { SectionHeader } from '@/components/common';
import { testimonials } from '@/data/products';
import { viewportOnce } from '@/animations';

const MotionBox = motion.create(Box);

export default function Testimonials() {
  const theme = useTheme();

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.beige' }}>
      <Container maxWidth="md">
        <SectionHeader
          title="What Our Customers Say"
          subtitle="Real stories from real customers who chose Vastra for their special moments"
        />

        <MotionBox
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            style={{ paddingBottom: '50px' }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <Box
                  sx={{
                    textAlign: 'center',
                    px: { xs: 2, md: 6 },
                    py: 4,
                  }}
                >
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 3,
                      border: '2px solid',
                      borderColor: 'gold.main',
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"Playfair Display", serif',
                        fontWeight: 700,
                        color: 'primary.main',
                        fontSize: '1.25rem',
                      }}
                    >
                      {testimonial.name.charAt(0)}
                    </Typography>
                  </Box>

                  <Rating
                    value={testimonial.rating}
                    readOnly
                    sx={{
                      mb: 2,
                      '& .MuiRating-iconFilled': { color: '#C9A961' },
                    }}
                  />

                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: '"Playfair Display", serif',
                      fontWeight: 600,
                      color: 'text.primary',
                      mb: 2,
                      fontSize: '1.25rem',
                    }}
                  >
                    &ldquo;{testimonial.title}&rdquo;
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.8,
                      mb: 3,
                      maxWidth: 500,
                      mx: 'auto',
                      fontStyle: 'italic',
                    }}
                  >
                    {testimonial.comment}
                  </Typography>

                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {testimonial.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {testimonial.location}
                  </Typography>
                  {testimonial.productBought && (
                    <Typography
                      variant="caption"
                      sx={{
                        display: 'block',
                        color: 'gold.dark',
                        mt: 0.5,
                        fontWeight: 500,
                      }}
                    >
                      Purchased: {testimonial.productBought}
                    </Typography>
                  )}
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </MotionBox>
      </Container>

      <style jsx global>{`
        .swiper-pagination-bullet {
          width: 8px !important;
          height: 8px !important;
          background: #C9A961 !important;
          opacity: 0.3 !important;
        }
        .swiper-pagination-bullet-active {
          opacity: 1 !important;
          transform: scale(1.3);
        }
      `}</style>
    </Box>
  );
}

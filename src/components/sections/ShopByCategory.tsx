'use client';

import { Box, Container, Typography, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { SectionHeader } from '@/components/common';
import { categories } from '@/data/products';
import { staggerContainer, viewportOnce } from '@/animations';

const MotionBox = motion.create(Box);

export default function ShopByCategory() {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <SectionHeader
          title="Shop By Category"
          subtitle="Explore our curated collection of sarees organized by fabric, occasion, and heritage tradition"
        />
        <MotionBox
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 2, md: 3 },
          }}
        >
          {categories.map((category) => (
            <MotionBox
              key={category.id}
              variants={{ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
            >
              <Link href={`/categories/${category.slug}`} style={{ textDecoration: 'none' }}>
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: 3,
                    overflow: 'hidden',
                    aspectRatio: '3/4',
                    cursor: 'pointer',
                    '&:hover .category-img': {
                      transform: 'scale(1.08)',
                    },
                    '&:hover .category-overlay': {
                      opacity: 0.9,
                    },
                  }}
                >
                  <Box
                    className="category-img"
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage: `url(${category.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    }}
                  />
                  <Box
                    className="category-overlay"
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(26,26,26,0.85) 0%, rgba(26,26,26,0.15) 50%, transparent 100%)',
                      transition: 'opacity 0.4s',
                    }}
                  />
                  <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, p: { xs: 2, md: 3 }, zIndex: 1 }}>
                    <Typography
                      sx={{
                        color: '#FFFFFF',
                        fontWeight: 700,
                        fontFamily: '"Playfair Display", serif',
                        fontSize: { xs: '0.9375rem', md: '1.125rem' },
                        display: 'block',
                        mb: 0.5,
                      }}
                    >
                      {category.name}
                    </Typography>
                    <Typography
                      sx={{
                        color: alpha('#FFFFFF', 0.7),
                        fontSize: '0.6875rem',
                      }}
                    >
                      {category.productCount} Products
                    </Typography>
                  </Box>
                </Box>
              </Link>
            </MotionBox>
          ))}
        </MotionBox>
      </Container>
    </Box>
  );
}

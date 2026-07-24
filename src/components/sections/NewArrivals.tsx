'use client';

import { useState } from 'react';
import { Box, Container, Button, Chip, useTheme, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/common';
import { ProductCard } from '@/components/product';
import { products } from '@/data/products';
import { staggerContainer, viewportOnce } from '@/animations';

const MotionBox = motion.create(Box);

const filterTabs = ['All', 'Silk', 'Cotton', 'Organza', 'Party'];

export default function NewArrivals() {
  const theme = useTheme();
  const [activeFilter, setActiveFilter] = useState('All');

  const newProducts = products.filter((p) => p.isNew);
  const filteredProducts =
    activeFilter === 'All'
      ? newProducts
      : newProducts.filter(
          (p) =>
            p.fabric.toLowerCase().includes(activeFilter.toLowerCase()) ||
            p.occasion.toLowerCase().includes(activeFilter.toLowerCase()),
        );

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <SectionHeader
          title="New Arrivals"
          subtitle="Be the first to discover our latest additions"
        />

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 6, flexWrap: 'wrap' }}>
          {filterTabs.map((tab) => (
            <Chip
              key={tab}
              label={tab}
              onClick={() => setActiveFilter(tab)}
              variant={activeFilter === tab ? 'filled' : 'outlined'}
              sx={{
                px: 2,
                py: 2.5,
                borderRadius: 2,
                fontWeight: 600,
                fontSize: '0.8125rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                bgcolor: activeFilter === tab ? 'primary.main' : 'transparent',
                color: activeFilter === tab ? '#FFFFFF' : 'text.secondary',
                borderColor: activeFilter === tab ? 'primary.main' : 'divider',
                '&:hover': {
                  bgcolor: activeFilter === tab ? 'primary.dark' : alpha(theme.palette.primary.main, 0.04),
                },
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </Box>

        <MotionBox
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: { xs: 2, md: 3 },
          }}
        >
          {filteredProducts.map((product) => (
            <MotionBox
              key={product.id}
              variants={{
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              <ProductCard product={product} />
            </MotionBox>
          ))}
        </MotionBox>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            variant="outlined"
            size="large"
            href="/products?sort=newest"
            sx={{
              px: 5,
              py: 1.5,
              borderColor: 'primary.main',
              color: 'primary.main',
              '&:hover': {
                bgcolor: 'primary.main',
                color: '#FFFFFF',
              },
            }}
          >
            View All New Arrivals
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

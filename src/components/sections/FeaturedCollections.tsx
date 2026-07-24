'use client';

import { Box, Container, Typography, Button, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { viewportOnce } from '@/animations';

const MotionBox = motion.create(Box);

const collections = [
  {
    id: 1,
    title: 'Bridal Luxe',
    subtitle: 'For the most special day',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&h=500&fit=crop',
    href: '/categories/wedding-sarees',
    gradient: 'linear-gradient(135deg, rgba(139,26,26,0.6), rgba(26,26,26,0.3))',
  },
  {
    id: 2,
    title: 'Heritage Weaves',
    subtitle: 'Traditional artistry reimagined',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=900&h=500&fit=crop',
    href: '/categories/banarasi-sarees',
    gradient: 'linear-gradient(135deg, rgba(201,169,97,0.5), rgba(26,26,26,0.3))',
  },
  {
    id: 3,
    title: 'Contemporary',
    subtitle: 'Modern elegance',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&h=500&fit=crop',
    href: '/products?featured=true',
    gradient: 'linear-gradient(135deg, rgba(45,45,45,0.6), rgba(139,26,26,0.2))',
  },
];

export default function FeaturedCollections() {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {collections.map((col) => (
            <Link key={col.id} href={col.href} style={{ textDecoration: 'none' }}>
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: 3,
                  overflow: 'hidden',
                  aspectRatio: '16/10',
                  cursor: 'pointer',
                  '&:hover .collection-img': {
                    transform: 'scale(1.08)',
                  },
                }}
              >
                <Box
                  className="collection-img"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url(${col.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: col.gradient,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    p: { xs: 3, md: 4 },
                    zIndex: 1,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#C9A961',
                      fontWeight: 600,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      fontSize: '0.625rem',
                      mb: 1,
                    }}
                  >
                    {col.subtitle}
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{
                      color: '#FFFFFF',
                      fontFamily: '"Playfair Display", serif',
                      fontWeight: 700,
                      mb: 2,
                      fontSize: { xs: '1.5rem', md: '1.75rem' },
                    }}
                  >
                    {col.title}
                  </Typography>
                  <Button
                    sx={{
                      alignSelf: 'flex-start',
                      color: '#FFFFFF',
                      borderBottom: '1px solid',
                      borderColor: alpha('#FFFFFF', 0.5),
                      borderRadius: 0,
                      px: 0,
                      pb: 0.5,
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      '&:hover': {
                        borderColor: '#C9A961',
                        bgcolor: 'transparent',
                      },
                    }}
                  >
                    Shop Now →
                  </Button>
                </Box>
              </Box>
            </Link>
          ))}
        </MotionBox>
      </Container>
    </Box>
  );
}

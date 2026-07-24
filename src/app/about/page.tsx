'use client';

import { Box, Container, Typography, Grid, Avatar, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import MainLayout from '@/components/layout/MainLayout';
import SectionHeader from '@/components/common/SectionHeader';
import { fadeInUp, viewportOnce } from '@/animations';

const MotionBox = motion.create(Box);

const stats = [
  { value: '50,000+', label: 'Happy Customers' },
  { value: '500+', label: 'Unique Designs' },
  { value: '200+', label: 'Artisan Partners' },
  { value: '15+', label: 'Years of Legacy' },
];

const values = [
  {
    title: 'Authenticity',
    description: 'Every saree is sourced directly from master artisans across India, ensuring genuine craftsmanship.',
  },
  {
    title: 'Quality',
    description: 'We use only the finest fabrics and materials, with rigorous quality checks at every stage.',
  },
  {
    title: 'Heritage',
    description: 'We preserve and promote traditional Indian weaving techniques passed down through generations.',
  },
  {
    title: 'Trust',
    description: 'Transparent pricing, secure transactions, and a hassle-free return policy.',
  },
];

export default function AboutPage() {
  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9' }}>
        <Box
          sx={{
            position: 'relative',
            height: { xs: 300, md: 450 },
            backgroundImage: 'url(https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1600&h=600&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            '&::after': {
              content: '""',
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))',
            },
          }}
        >
          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
            <Typography
              variant="h2"
              sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700, mb: 2 }}
            >
              About Vastra
            </Typography>
            <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 300, maxWidth: 600 }}>
              Preserving India&apos;s textile heritage, one saree at a time
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
          <Grid container spacing={6} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <MotionBox {...fadeInUp} viewport={viewportOnce}>
                <Typography variant="overline" sx={{ color: '#C9A961', fontWeight: 600, letterSpacing: '0.15em' }}>
                  Our Story
                </Typography>
                <Typography
                  variant="h4"
                  sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mt: 1, mb: 3 }}
                >
                  A Legacy of Timeless Elegance
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
                  Founded in the holy city of Varanasi, Vastra was born from a deep love for India&apos;s rich textile
                  traditions. What started as a small family boutique has grown into a trusted destination for premium
                  sarees across the country and beyond.
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2 }}>
                  Our mission is to bridge the gap between traditional artisans and modern consumers, ensuring that the
                  art of handloom weaving thrives for generations to come. Every saree in our collection tells a story
                  of skill, patience, and cultural heritage.
                </Typography>
              </MotionBox>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: 'relative',
                  height: 400,
                  borderRadius: 3,
                  overflow: 'hidden',
                  backgroundImage: 'url(https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&h=600&fit=crop)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </Grid>
          </Grid>

          <Box sx={{ my: { xs: 6, md: 10 } }}>
            <Grid container spacing={4}>
              {stats.map((stat) => (
                <Grid key={stat.label} size={{ xs: 6, md: 3 }}>
                  <MotionBox {...fadeInUp} viewport={viewportOnce} sx={{ textAlign: 'center' }}>
                    <Typography
                      variant="h3"
                      sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, color: 'primary.main', mb: 1 }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                      {stat.label}
                    </Typography>
                  </MotionBox>
                </Grid>
              ))}
            </Grid>
          </Box>

          <SectionHeader
            title="Our Values"
            subtitle="The principles that guide everything we do"
          />
          <Grid container spacing={4}>
            {values.map((v) => (
              <Grid key={v.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <MotionBox {...fadeInUp} viewport={viewportOnce}>
                  <Box sx={{ p: 3, borderRadius: 3, border: '1px solid #eee', height: '100%' }}>
                    <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1.5 }}>
                      {v.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                      {v.description}
                    </Typography>
                  </Box>
                </MotionBox>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </MainLayout>
  );
}

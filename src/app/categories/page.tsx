'use client';

import { Box, Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import { categories } from '@/data/products';

export default function CategoriesPage() {
  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700, mb: 1 }}>
              Shop by Category
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Explore our curated collection of sarees by type
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Grid container spacing={3}>
            {categories.map((cat) => (
              <Grid key={cat.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Link href={`/categories/${cat.slug}`} style={{ textDecoration: 'none' }}>
                  <Card
                    sx={{
                      borderRadius: 3, overflow: 'hidden', position: 'relative', height: 300,
                      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                      transition: 'all 0.3s',
                      '&:hover': { boxShadow: '0 8px 30px rgba(0,0,0,0.15)', transform: 'translateY(-4px)' },
                      '&:hover .overlay': { opacity: 0.6 },
                      '&:hover .text': { transform: 'translateY(0)' },
                    }}
                  >
                    <CardMedia component="img" image={cat.image} alt={cat.name} sx={{ height: 300, objectFit: 'cover' }} />
                    <Box
                      className="overlay"
                      sx={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(to top, rgba(26,26,26,0.8) 0%, rgba(26,26,26,0.3) 100%)',
                        opacity: 0.85, transition: 'opacity 0.3s',
                      }}
                    />
                    <CardContent
                      sx={{
                        position: 'absolute', bottom: 0, left: 0, right: 0, p: 3,
                        color: '#fff',
                      }}
                    >
                      <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 0.5, transform: 'translateY(-8px)', transition: 'transform 0.3s' }} className="text">
                        {cat.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', transform: 'translateY(-8px)', transition: 'transform 0.3s 0.05s' }} className="text">
                        {cat.productCount} Products
                      </Typography>
                    </CardContent>
                  </Card>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </MainLayout>
  );
}

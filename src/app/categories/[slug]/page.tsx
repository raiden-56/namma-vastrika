'use client';

import { useParams } from 'next/navigation';
import { Box, Container, Typography, Grid } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';
import ProductCard from '@/components/product/ProductCard';
import { products, categories } from '@/data/products';

export default function CategoryDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const category = categories.find((c) => c.slug === slug);
  const filtered = products.filter((p) => p.categorySlug === slug);

  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700, mb: 1 }}>
              {category?.name || 'Category'}
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              {category?.description || `Browse our collection of ${category?.name || 'sarees'}`}
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          {filtered.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1 }}>
                No products found in this category
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Check back soon — we&apos;re always adding new designs!
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {filtered.map((product) => (
                <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>
    </MainLayout>
  );
}

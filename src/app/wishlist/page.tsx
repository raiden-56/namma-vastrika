'use client';

import { Box, Container, Typography, Grid, IconButton, Button, Stack } from '@mui/material';
import { Delete as DeleteIcon, FavoriteBorder as EmptyIcon } from '@mui/icons-material';
import MainLayout from '@/components/layout/MainLayout';
import ProductCard from '@/components/product/ProductCard';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { removeFromWishlist } from '@/redux/slices/wishlistSlice';
import { showSnackbar } from '@/redux/slices/uiSlice';
import Link from 'next/link';

export default function WishlistPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.wishlist.items);

  const handleRemove = (id: string, name: string) => {
    dispatch(removeFromWishlist(id));
    dispatch(showSnackbar({ message: `${name} removed from wishlist`, severity: 'info' }));
  };

  if (items.length === 0) {
    return (
      <MainLayout>
        <Container sx={{ py: 10, textAlign: 'center' }}>
          <EmptyIcon sx={{ fontSize: 80, color: '#ddd', mb: 2 }} />
          <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', mb: 2 }}>
            Your Wishlist is Empty
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
            Save your favorite sarees here for later.
          </Typography>
          <Link href="/products" style={{ textDecoration: 'none' }}>
            <Button variant="contained" sx={{ py: 1.5, px: 4, fontWeight: 700, textTransform: 'none', bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}>
              Explore Collection
            </Button>
          </Link>
        </Container>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700 }}>
              My Wishlist
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', mt: 1 }}>
              {items.length} item{items.length > 1 ? 's' : ''} saved
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
          <Grid container spacing={3}>
            {items.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </MainLayout>
  );
}

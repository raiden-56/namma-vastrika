'use client';

import { Box, Container, Typography, Button } from '@mui/material';
import { CheckCircle as CheckIcon } from '@mui/icons-material';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';

export default function ThankYouPage() {
  return (
    <MainLayout>
      <Container sx={{ py: { xs: 8, md: 12 }, textAlign: 'center' }}>
        <CheckIcon sx={{ fontSize: 80, color: '#C9A961', mb: 3 }} />
        <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 2 }}>
          Thank You for Your Order!
        </Typography>
        <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 300, mb: 1 }}>
          Your order has been placed successfully.
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, maxWidth: 500, mx: 'auto' }}>
          We&apos;ll send you an email with your order details and tracking information. Your sarees will be carefully packed and shipped within 1-2 business days.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <Button variant="contained" sx={{ py: 1.5, px: 4, fontWeight: 700, textTransform: 'none', bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}>
              Back to Home
            </Button>
          </Link>
          <Link href="/products" style={{ textDecoration: 'none' }}>
            <Button variant="outlined" sx={{ py: 1.5, px: 4, fontWeight: 600, textTransform: 'none', borderColor: '#C9A961', color: '#C9A961' }}>
              Continue Shopping
            </Button>
          </Link>
        </Box>
      </Container>
    </MainLayout>
  );
}

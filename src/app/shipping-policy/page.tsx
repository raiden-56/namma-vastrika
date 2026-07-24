'use client';

import { Box, Container, Typography } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';

export default function ShippingPolicyPage() {
  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="md">
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700 }}>
              Shipping Policy
            </Typography>
          </Container>
        </Box>
        <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1 }}>
            Free Shipping
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            We offer free standard shipping on all orders above ₹5,000 within India. For orders below ₹5,000, a flat shipping fee of ₹250 applies.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Delivery Timelines
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            Standard delivery takes 5-7 business days. Express delivery (where available) takes 2-3 business days. Delivery times may vary based on your location and product availability.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Order Tracking
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            Once your order is shipped, you will receive an email and SMS with your tracking number. You can track your order status through our website or the carrier&apos;s tracking page.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Packaging
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2 }}>
            Each saree is carefully packed in a protective cover and shipped in a sturdy box to ensure it reaches you in perfect condition. Premium orders come in our signature gift packaging.
          </Typography>
        </Container>
      </Box>
    </MainLayout>
  );
}

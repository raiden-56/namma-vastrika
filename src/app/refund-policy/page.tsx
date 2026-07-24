'use client';

import { Box, Container, Typography } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';

export default function RefundPolicyPage() {
  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="md">
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700 }}>
              Refund Policy
            </Typography>
          </Container>
        </Box>
        <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1 }}>
            7-Day Return Policy
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            We offer a 7-day return policy from the date of delivery. If you are not satisfied with your purchase, you may return the item in its original condition with all tags attached.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Eligibility for Returns
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            To be eligible for a return, the item must be unused, in its original packaging, and in the same condition that you received it. Items that have been worn, washed, altered, or damaged are not eligible for return.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Refund Process
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            Once we receive and inspect the returned item, we will process your refund within 5-7 business days. The refund will be credited to your original payment method.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Non-Refundable Items
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2 }}>
            Items on sale, custom orders, and gift cards are non-refundable. Shipping charges are also non-refundable unless the return is due to our error.
          </Typography>
        </Container>
      </Box>
    </MainLayout>
  );
}

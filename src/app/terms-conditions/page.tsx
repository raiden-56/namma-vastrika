'use client';

import { Box, Container, Typography } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';

export default function TermsPage() {
  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="md">
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700 }}>
              Terms & Conditions
            </Typography>
          </Container>
        </Box>
        <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            Welcome to Vastra. By accessing and using our website, you agree to comply with and be bound by the following terms and conditions.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Products & Pricing
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            All product descriptions, images, and prices are as accurate as possible. We reserve the right to modify prices without prior notice. Colors displayed on screen may vary slightly from actual product colors due to monitor differences.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Orders
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            Placing an order constitutes an offer to purchase. We reserve the right to accept or decline any order. In case of pricing errors, we will notify you before processing the order.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Intellectual Property
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            All content on this website, including images, text, logos, and designs, is the property of Vastra and is protected by intellectual property laws. Unauthorized use is prohibited.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Limitation of Liability
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2 }}>
            Vastra shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or website. Our liability is limited to the purchase price of the product.
          </Typography>
        </Container>
      </Box>
    </MainLayout>
  );
}

'use client';

import { Box, Container, Typography } from '@mui/material';
import MainLayout from '@/components/layout/MainLayout';

export default function PrivacyPolicyPage() {
  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="md">
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700 }}>
              Privacy Policy
            </Typography>
          </Container>
        </Box>
        <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            At Vastra, we value your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit our website or make a purchase.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Information We Collect
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            We collect personal information such as your name, email address, phone number, and shipping address when you place an order. We also collect non-personal data like browser type, device information, and browsing behavior to improve our services.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            How We Use Your Information
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            Your information is used to process orders, send order updates, improve our website, and send promotional communications (with your consent). We do not sell or share your personal information with third parties for their marketing purposes.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Data Security
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            We implement industry-standard security measures to protect your personal information. All payment transactions are encrypted and processed through secure payment gateways.
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1, mt: 3 }}>
            Contact Us
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2 }}>
            If you have any questions about this Privacy Policy, please contact us at hello@vastra.com or call +91 98765 43210.
          </Typography>
        </Container>
      </Box>
    </MainLayout>
  );
}

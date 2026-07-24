'use client';

import { Box, Container, Typography, Grid, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import {
  LocalShipping as ShippingIcon,
  Verified as QualityIcon,
  Autorenew as ReturnsIcon,
  Lock as SecureIcon,
  HeadsetMic as SupportIcon,
  CardGiftcard as GiftIcon,
} from '@mui/icons-material';
import { SectionHeader } from '@/components/common';
import { staggerContainer, viewportOnce } from '@/animations';

const MotionBox = motion.create(Box);

const features = [
  {
    icon: ShippingIcon,
    title: 'Free Shipping',
    description: 'Free delivery on all orders above ₹2,000 across India',
  },
  {
    icon: QualityIcon,
    title: 'Premium Quality',
    description: 'Every saree is authenticated by our expert quality team',
  },
  {
    icon: ReturnsIcon,
    title: 'Easy Returns',
    description: '7-day hassle-free returns and exchanges',
  },
  {
    icon: SecureIcon,
    title: 'Secure Payment',
    description: '100% secure payment gateway with multiple options',
  },
  {
    icon: SupportIcon,
    title: '24/7 Support',
    description: 'Dedicated customer support via phone, email, and chat',
  },
  {
    icon: GiftIcon,
    title: 'Gift Packaging',
    description: 'Complimentary luxury gift packaging for every order',
  },
];

export default function WhyChooseUs() {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: alpha('#C9A961', 0.03),
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -100,
          left: -100,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: alpha('#8B1A1A', 0.05),
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <SectionHeader
          title="Why Choose Vastra"
          subtitle="We bring you the finest Indian sarees with an unmatched shopping experience"
        />

        <MotionBox
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportOnce}
        >
          <Grid container spacing={{ xs: 3, md: 4 }}>
            {features.map((feature) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={feature.title}>
                <MotionBox
                  variants={{
                    initial: { opacity: 0, y: 30 },
                    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                  }}
                  sx={{
                    textAlign: 'center',
                    p: { xs: 3, md: 4 },
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: alpha('#FFFFFF', 0.06),
                    transition: 'all 0.4s ease',
                    '&:hover': {
                      borderColor: alpha('#C9A961', 0.3),
                      bgcolor: alpha('#C9A961', 0.03),
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      bgcolor: alpha('#C9A961', 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2.5,
                    }}
                  >
                    <feature.icon sx={{ color: '#C9A961', fontSize: '1.5rem' }} />
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      color: '#FFFFFF',
                      fontFamily: '"Playfair Display", serif',
                      fontWeight: 600,
                      mb: 1,
                      fontSize: '1.125rem',
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: alpha('#FFFFFF', 0.6), lineHeight: 1.7 }}
                  >
                    {feature.description}
                  </Typography>
                </MotionBox>
              </Grid>
            ))}
          </Grid>
        </MotionBox>
      </Container>
    </Box>
  );
}

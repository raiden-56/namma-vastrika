'use client';

import { Box, Container, Typography, TextField, Button, alpha } from '@mui/material';
import { motion } from 'framer-motion';
import { viewportOnce } from '@/animations';

const MotionBox = motion.create(Box);

export default function Newsletter() {
  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(135deg, #8B1A1A 0%, #6B1010 50%, #420C0C 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `radial-gradient(circle at 20% 50%, ${alpha('#C9A961', 0.08)} 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, ${alpha('#C9A961', 0.05)} 0%, transparent 50%)`,
        }}
      />

      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <MotionBox
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="caption"
            sx={{
              color: '#C9A961',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontSize: '0.75rem',
              display: 'block',
              mb: 2,
            }}
          >
            Stay Connected
          </Typography>
          <Typography
            variant="h3"
            sx={{
              color: '#FFFFFF',
              fontFamily: '"Playfair Display", serif',
              fontWeight: 700,
              mb: 2,
              fontSize: { xs: '1.75rem', md: '2.25rem' },
            }}
          >
            Join Our Inner Circle
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: alpha('#FFFFFF', 0.7),
              mb: 4,
              lineHeight: 1.7,
            }}
          >
            Subscribe for exclusive access to new collections, special offers, and styling tips
          </Typography>

          <Box
            sx={{
              display: 'flex',
              gap: 1.5,
              flexDirection: { xs: 'column', sm: 'row' },
            }}
          >
            <TextField
              fullWidth
              placeholder="Enter your email address"
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: alpha('#FFFFFF', 0.1),
                  borderRadius: 2,
                  color: '#FFFFFF',
                  backdropFilter: 'blur(10px)',
                  '& fieldset': { borderColor: alpha('#FFFFFF', 0.2) },
                  '&:hover fieldset': { borderColor: '#C9A961' },
                  '&.Mui-focused fieldset': { borderColor: '#C9A961' },
                },
                '& input::placeholder': { color: alpha('#FFFFFF', 0.5) },
              }}
            />
            <Button
              variant="contained"
              sx={{
                px: 4,
                py: 1.5,
                bgcolor: '#C9A961',
                color: '#1A1A1A',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                fontSize: '0.8125rem',
                borderRadius: 2,
                whiteSpace: 'nowrap',
                '&:hover': {
                  bgcolor: '#D4BA7A',
                },
              }}
            >
              Subscribe
            </Button>
          </Box>
        </MotionBox>
      </Container>
    </Box>
  );
}

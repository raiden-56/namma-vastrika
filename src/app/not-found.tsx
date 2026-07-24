'use client';

import { Box, Container, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function NotFound() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', bgcolor: '#FEFCF9' }}>
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <Typography
          variant="h1"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 900,
            fontSize: { xs: '6rem', md: '10rem' },
            color: '#C9A961',
            lineHeight: 1,
            mb: 2,
          }}
        >
          404
        </Typography>
        <Typography
          variant="h4"
          sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 2 }}
        >
          Page Not Found
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, maxWidth: 400, mx: 'auto' }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <Button
              variant="contained"
              sx={{
                py: 1.5, px: 4, fontWeight: 700, textTransform: 'none',
                bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' },
              }}
            >
              Back to Home
            </Button>
          </Link>
          <Link href="/products" style={{ textDecoration: 'none' }}>
            <Button
              variant="outlined"
              sx={{
                py: 1.5, px: 4, fontWeight: 600, textTransform: 'none',
                borderColor: '#C9A961', color: '#C9A961',
              }}
            >
              Browse Collection
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}

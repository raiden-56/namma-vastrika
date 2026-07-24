'use client';

import Link from 'next/link';
import { Box, Container, Grid, Typography, IconButton, TextField, Button, Divider, alpha, useTheme } from '@mui/material';
import {
  Facebook as FacebookIcon,
  Instagram as InstagramIcon,
  Twitter as TwitterIcon,
  Pinterest as PinterestIcon,
  YouTube as YouTubeIcon,
  Send as SendIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  AccessTime as ClockIcon,
  CreditCard as CardIcon,
} from '@mui/icons-material';
import { FOOTER_LINKS } from '@/constants/navigation';
import { SITE_CONFIG } from '@/config/site';

export default function Footer() {
  const theme = useTheme();

  return (
    <Box component="footer" sx={{ bgcolor: '#1A1A1A', color: '#E0E0E0', pt: { xs: 6, md: 10 }, pb: 3 }}>
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ mb: { xs: 4, md: 6 } }}>
          <Grid size={{ xs: 12, md: 4, lg: 3 }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                color: '#C9A961',
                mb: 2,
                fontSize: { xs: '1.5rem', md: '1.75rem' },
              }}
            >
              Vastra
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, lineHeight: 1.8, color: '#9E9E9E' }}>
              Curating the finest collection of premium Indian sarees since 2010. 
              Each saree tells a story of heritage, craftsmanship, and timeless elegance.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[FacebookIcon, InstagramIcon, TwitterIcon, PinterestIcon, YouTubeIcon].map(
                (Icon, i) => (
                  <IconButton
                    key={i}
                    sx={{
                      color: '#9E9E9E',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '50%',
                      '&:hover': {
                        color: '#C9A961',
                        borderColor: '#C9A961',
                        bgcolor: alpha('#C9A961', 0.1),
                      },
                    }}
                  >
                    <Icon sx={{ fontSize: '1.125rem' }} />
                  </IconButton>
                ),
              )}
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: '#FFFFFF',
                mb: 2,
                fontFamily: '"Playfair Display", serif',
                letterSpacing: '0.02em',
              }}
            >
              {FOOTER_LINKS.shop.title}
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {FOOTER_LINKS.shop.links.map((link) => (
                <Box component="li" key={link.label} sx={{ mb: 1 }}>
                  <Link
                    href={link.href}
                    style={{
                      textDecoration: 'none',
                      color: '#9E9E9E',
                      fontSize: '0.8125rem',
                      transition: 'color 0.3s',
                    }}
                  >
                    {link.label}
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: '#FFFFFF',
                mb: 2,
                fontFamily: '"Playfair Display", serif',
              }}
            >
              {FOOTER_LINKS.information.title}
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {FOOTER_LINKS.information.links.map((link) => (
                <Box component="li" key={link.label} sx={{ mb: 1 }}>
                  <Link
                    href={link.href}
                    style={{
                      textDecoration: 'none',
                      color: '#9E9E9E',
                      fontSize: '0.8125rem',
                      transition: 'color 0.3s',
                    }}
                  >
                    {link.label}
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: '#FFFFFF',
                mb: 2,
                fontFamily: '"Playfair Display", serif',
              }}
            >
              {FOOTER_LINKS.policies.title}
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {FOOTER_LINKS.policies.links.map((link) => (
                <Box component="li" key={link.label} sx={{ mb: 1 }}>
                  <Link
                    href={link.href}
                    style={{
                      textDecoration: 'none',
                      color: '#9E9E9E',
                      fontSize: '0.8125rem',
                      transition: 'color 0.3s',
                    }}
                  >
                    {link.label}
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 4, lg: 3 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: '#FFFFFF',
                mb: 2,
                fontFamily: '"Playfair Display", serif',
              }}
            >
              Get In Touch
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                <LocationIcon sx={{ color: '#C9A961', fontSize: '1.125rem', mt: 0.25 }} />
                <Typography variant="body2" sx={{ color: '#9E9E9E', fontSize: '0.8125rem' }}>
                  {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city},{' '}
                  {SITE_CONFIG.address.state} {SITE_CONFIG.address.zip}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <PhoneIcon sx={{ color: '#C9A961', fontSize: '1.125rem' }} />
                <Typography variant="body2" sx={{ color: '#9E9E9E', fontSize: '0.8125rem' }}>
                  {SITE_CONFIG.phone}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <EmailIcon sx={{ color: '#C9A961', fontSize: '1.125rem' }} />
                <Typography variant="body2" sx={{ color: '#9E9E9E', fontSize: '0.8125rem' }}>
                  {SITE_CONFIG.email}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <ClockIcon sx={{ color: '#C9A961', fontSize: '1.125rem' }} />
                <Typography variant="body2" sx={{ color: '#9E9E9E', fontSize: '0.8125rem' }}>
                  Mon-Sat: {SITE_CONFIG.workingHours.weekdays}
                </Typography>
              </Box>
            </Box>

            <Typography variant="subtitle2" sx={{ color: '#FFFFFF', mb: 1.5, fontWeight: 600 }}>
              Subscribe to Our Newsletter
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Your email address"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'rgba(255,255,255,0.05)',
                    borderRadius: 2,
                    color: '#FFFFFF',
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                    '&:hover fieldset': { borderColor: '#C9A961' },
                    '&.Mui-focused fieldset': { borderColor: '#C9A961' },
                  },
                  '& input::placeholder': { color: '#757575' },
                }}
              />
              <Button
                variant="contained"
                sx={{
                  minWidth: 48,
                  background: 'linear-gradient(135deg, #8B1A1A, #6B1010)',
                  borderRadius: 2,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #A52A2A, #8B1A1A)',
                  },
                }}
              >
                <SendIcon sx={{ fontSize: '1.125rem' }} />
              </Button>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mb: 3 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ color: '#757575', fontSize: '0.75rem' }}>
            &copy; {new Date().getFullYear()} Vastra. All rights reserved. Crafted with love in India.
          </Typography>

          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            {['Visa', 'Mastercard', 'UPI', 'PayTM', 'GPay'].map((method) => (
              <Box
                key={method}
                sx={{
                  px: 1.5,
                  py: 0.5,
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 1,
                  fontSize: '0.625rem',
                  color: '#9E9E9E',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                }}
              >
                {method}
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

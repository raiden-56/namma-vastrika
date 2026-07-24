'use client';

import { useState } from 'react';
import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails, TextField, InputAdornment } from '@mui/material';
import { ExpandMore as ExpandIcon, Search as SearchIcon } from '@mui/icons-material';
import MainLayout from '@/components/layout/MainLayout';

const faqData = [
  {
    category: 'Ordering',
    items: [
      { q: 'How do I place an order?', a: 'Browse our collection, select your favorite saree, choose size/color, and click "Add to Cart". Then proceed to checkout, fill in your details, select payment method, and place your order.' },
      { q: 'Can I modify my order after placing it?', a: 'You can modify your order within 2 hours of placing it. Please contact our support team with your order number.' },
      { q: 'What payment methods do you accept?', a: 'We accept Cash on Delivery, UPI (Google Pay, PhonePe, Paytm), and all major Credit/Debit cards. All online payments are secured with industry-standard encryption.' },
    ],
  },
  {
    category: 'Shipping',
    items: [
      { q: 'How long does delivery take?', a: 'Standard delivery takes 5-7 business days. Express delivery (where available) takes 2-3 business days. Delivery times may vary based on your location.' },
      { q: 'Is there free shipping?', a: 'Yes! We offer free shipping on all orders above ₹5,000. For orders below ₹5,000, a flat shipping fee of ₹250 applies.' },
      { q: 'Do you ship internationally?', a: 'Currently we ship within India. We are working on expanding to international shipping. Subscribe to our newsletter to be notified when we launch international delivery.' },
    ],
  },
  {
    category: 'Returns & Exchanges',
    items: [
      { q: 'What is your return policy?', a: 'We offer a 7-day return policy from the date of delivery. The saree must be in its original condition with tags attached and in the original packaging.' },
      { q: 'How do I initiate a return?', a: 'Contact our support team with your order number and reason for return. We\'ll arrange a pickup from your address within 48 hours.' },
      { q: 'When will I receive my refund?', a: 'Refunds are processed within 5-7 business days after we receive the returned item. The amount will be credited to your original payment method.' },
    ],
  },
  {
    category: 'Product Care',
    items: [
      { q: 'How should I store my silk sarees?', a: 'Store silk sarees in a clean, dry place wrapped in soft muslin cloth. Avoid plastic covers as they can trap moisture. Keep them away from direct sunlight.' },
      { q: 'Can I wash silk sarees at home?', a: 'We recommend dry cleaning for all silk sarees to maintain their luster and longevity. Cotton sarees can be hand washed with mild detergent in cold water.' },
      { q: 'How do I remove stains from my saree?', a: 'Blot the stain immediately with a clean cloth. Avoid rubbing. For silk, consult a professional dry cleaner. For cotton, gentle hand washing with mild soap may work.' },
    ],
  },
];

export default function FAQPage() {
  const [search, setSearch] = useState('');

  const filtered = faqData
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          !search ||
          item.q.toLowerCase().includes(search.toLowerCase()) ||
          item.a.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="md">
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700, textAlign: 'center', mb: 1 }}>
              Frequently Asked Questions
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 4 }}>
              Find answers to common questions about our products and services
            </Typography>
            <TextField
              fullWidth placeholder="Search FAQs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#fff' }} /></InputAdornment>,
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 3,
                  color: '#fff', '& fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                  '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                  '&.Mui-focused fieldset': { borderColor: '#C9A961' },
                },
                '& .MuiInputBase-input::placeholder': { color: 'rgba(255,255,255,0.5)' },
              }}
            />
          </Container>
        </Box>

        <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
          {filtered.map((cat) => (
            <Box key={cat.category} sx={{ mb: 4 }}>
              <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 2 }}>
                {cat.category}
              </Typography>
              {cat.items.map((item) => (
                <Accordion key={item.q} sx={{ mb: 1, borderRadius: 2, overflow: 'hidden', '&::before': { display: 'none' } }}>
                  <AccordionSummary expandIcon={<ExpandIcon />} sx={{ '& .MuiAccordionSummary-content': { fontWeight: 600 } }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>{item.q}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                      {item.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          ))}
        </Container>
      </Box>
    </MainLayout>
  );
}

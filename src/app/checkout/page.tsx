'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box, Container, Typography, Grid, TextField, Button, Card, CardContent,
  Radio, RadioGroup, FormControlLabel, FormControl, FormLabel, Divider, Stack,
} from '@mui/material';
import { CreditCard as CardIcon, AccountBalance as BankIcon, Payment as UpiIcon } from '@mui/icons-material';
import MainLayout from '@/components/layout/MainLayout';
import { useAppSelector } from '@/hooks';
import { formatPrice } from '@/utils/formatPrice';

export default function CheckoutPage() {
  const router = useRouter();
  const items = useAppSelector((state) => state.cart.items);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 5000 ? 0 : 250;
  const total = subtotal + shipping;
  const [paymentMethod, setPaymentMethod] = useState('cod');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/thank-you');
  };

  if (items.length === 0) {
    return (
      <MainLayout>
        <Container sx={{ py: 10, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', mb: 2 }}>No Items to Checkout</Typography>
          <Button onClick={() => router.push('/products')} variant="contained" sx={{ textTransform: 'none' }}>
            Browse Products
          </Button>
        </Container>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg">
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700 }}>
              Checkout
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={4}>
              <Grid size={{ xs: 12, md: 7 }}>
                <Card sx={{ borderRadius: 3, boxShadow: '0 2px 10px rgba(0,0,0,0.04)', mb: 3 }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 3 }}>
                      Shipping Information
                    </Typography>
                    <Grid container spacing={3}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField fullWidth label="First Name" required size="small" />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField fullWidth label="Last Name" required size="small" />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField fullWidth label="Email Address" type="email" required size="small" />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField fullWidth label="Phone Number" required size="small" />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField fullWidth label="Address" required size="small" />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField fullWidth label="City" required size="small" />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField fullWidth label="State" required size="small" />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField fullWidth label="PIN Code" required size="small" />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>

                <Card sx={{ borderRadius: 3, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 3 }}>
                      Payment Method
                    </Typography>
                    <FormControl>
                      <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                        <FormControlLabel value="cod" control={<Radio sx={{ '&.Mui-checked': { color: 'primary.main' } }} />} label={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <BankIcon sx={{ color: '#C9A961' }} />
                            <Typography variant="body2">Cash on Delivery</Typography>
                          </Box>
                        } />
                        <FormControlLabel value="upi" control={<Radio sx={{ '&.Mui-checked': { color: 'primary.main' } }} />} label={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <UpiIcon sx={{ color: '#C9A961' }} />
                            <Typography variant="body2">UPI Payment</Typography>
                          </Box>
                        } />
                        <FormControlLabel value="card" control={<Radio sx={{ '&.Mui-checked': { color: 'primary.main' } }} />} label={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CardIcon sx={{ color: '#C9A961' }} />
                            <Typography variant="body2">Credit / Debit Card</Typography>
                          </Box>
                        } />
                      </RadioGroup>
                    </FormControl>
                  </CardContent>
                </Card>
              </Grid>

              <Grid size={{ xs: 12, md: 5 }}>
                <Card sx={{ borderRadius: 3, boxShadow: '0 2px 10px rgba(0,0,0,0.04)', position: 'sticky', top: 100 }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 3 }}>
                      Order Summary
                    </Typography>
                    <Stack spacing={2}>
                      {items.map((item) => (
                        <Box key={`${item.product.id}-${item.selectedColor}`} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography variant="body2" sx={{ color: 'text.secondary', flex: 1, pr: 2 }}>
                            {item.product.name} x {item.quantity}
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {formatPrice(item.product.price * item.quantity)}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>Subtotal</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatPrice(subtotal)}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>Shipping</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>Total</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>{formatPrice(total)}</Typography>
                    </Box>

                    <Button
                      type="submit" variant="contained" fullWidth
                      sx={{ py: 1.5, fontWeight: 700, textTransform: 'none', bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
                    >
                      Place Order
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
    </MainLayout>
  );
}

'use client';

import { Box, Container, Typography, Grid, IconButton, Button, Divider, TextField, Stack } from '@mui/material';
import { Delete as DeleteIcon, Add as AddIcon, Remove as RemoveIcon, ShoppingBag as ShoppingBagIcon } from '@mui/icons-material';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { removeFromCart, updateQuantity } from '@/redux/slices/cartSlice';
import { showSnackbar } from '@/redux/slices/uiSlice';
import { formatPrice } from '@/utils/formatPrice';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 5000 ? 0 : 250;
  const total = subtotal + shipping;

  const handleRemove = (item: typeof items[0]) => {
    dispatch(removeFromCart({
      productId: item.product.id,
      selectedColor: item.selectedColor,
      selectedSize: item.selectedSize,
    }));
    dispatch(showSnackbar({ message: `${item.product.name} removed from cart`, severity: 'info' }));
  };

  const handleQuantityChange = (item: typeof items[0], quantity: number) => {
    if (quantity < 1) return;
    dispatch(updateQuantity({
      productId: item.product.id,
      selectedColor: item.selectedColor,
      selectedSize: item.selectedSize,
      quantity,
    }));
  };

  if (items.length === 0) {
    return (
      <MainLayout>
        <Container sx={{ py: 10, textAlign: 'center' }}>
          <ShoppingBagIcon sx={{ fontSize: 80, color: '#ddd', mb: 2 }} />
          <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', mb: 2 }}>
            Your Cart is Empty
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
            Looks like you haven&apos;t added anything to your cart yet.
          </Typography>
          <Link href="/products" style={{ textDecoration: 'none' }}>
            <Button
              variant="contained"
              sx={{ py: 1.5, px: 4, fontWeight: 700, textTransform: 'none', bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
            >
              Start Shopping
            </Button>
          </Link>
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
              Shopping Cart
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', mt: 1 }}>
              {items.length} item{items.length > 1 ? 's' : ''} in your cart
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 8 }}>
              <Stack spacing={3}>
                {items.map((item) => (
                  <Box key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} sx={{ display: 'flex', gap: 3, p: 3, bgcolor: '#fff', borderRadius: 3, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                    <Link href={`/products/${item.product.slug}`} style={{ textDecoration: 'none', flexShrink: 0 }}>
                      <Box sx={{ position: 'relative', width: 120, height: 150, borderRadius: 2, overflow: 'hidden', backgroundImage: `url(${item.product.thumbnail})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                      </Box>
                    </Link>
                    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Box>
                          <Typography variant="caption" sx={{ color: '#C9A961', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            {item.product.brand}
                          </Typography>
                          <Link href={`/products/${item.product.slug}`} style={{ textDecoration: 'none' }}>
                            <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary', '&:hover': { color: 'primary.main' } }}>
                              {item.product.name}
                            </Typography>
                          </Link>
                          {item.selectedColor && <Typography variant="caption" sx={{ color: 'text.secondary' }}>Color: {item.selectedColor}</Typography>}
                          {item.selectedSize && <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>Size: {item.selectedSize}</Typography>}
                        </Box>
                        <IconButton size="small" onClick={() => handleRemove(item)}>
                          <DeleteIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                        </IconButton>
                      </Box>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto', pt: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #eee', borderRadius: 1 }}>
                          <IconButton size="small" onClick={() => handleQuantityChange(item, item.quantity - 1)}>
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <Typography sx={{ px: 1.5, fontWeight: 600, fontSize: '0.875rem' }}>{item.quantity}</Typography>
                          <IconButton size="small" onClick={() => handleQuantityChange(item, item.quantity + 1)}>
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>
                        <Typography variant="body1" sx={{ fontWeight: 700, color: 'primary.main' }}>
                          {formatPrice(item.product.price * item.quantity)}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ p: 4, bgcolor: '#fff', borderRadius: 3, boxShadow: '0 2px 10px rgba(0,0,0,0.04)', position: 'sticky', top: 100 }}>
                <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 3 }}>
                  Order Summary
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <TextField
                    fullWidth placeholder="Coupon code" size="small"
                    slotProps={{
                      input: {
                        endAdornment: (
                          <Button size="small" sx={{ textTransform: 'none', color: '#C9A961', fontWeight: 600 }}>
                            Apply
                          </Button>
                        ),
                      },
                    }}
                  />
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Subtotal</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatPrice(subtotal)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Shipping</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</Typography>
                </Box>
                {shipping > 0 && (
                  <Typography variant="caption" sx={{ color: '#C9A961', display: 'block', mb: 2 }}>
                    Add {formatPrice(5000 - subtotal)} more for free shipping
                  </Typography>
                )}

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Total</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>{formatPrice(total)}</Typography>
                </Box>

                <Link href="/checkout" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained" fullWidth
                    sx={{ py: 1.5, fontWeight: 700, textTransform: 'none', bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
                  >
                    Proceed to Checkout
                  </Button>
                </Link>

                <Link href="/products" style={{ textDecoration: 'none' }}>
                  <Button fullWidth sx={{ mt: 1.5, textTransform: 'none', color: 'text.secondary' }}>
                    Continue Shopping
                  </Button>
                </Link>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </MainLayout>
  );
}

'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Rating,
  Chip,
  IconButton,
  Divider,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Tabs,
  Tab,
  Breadcrumbs,
  Stack,
} from '@mui/material';
import {
  FavoriteBorder as WishlistIcon,
  Favorite as WishlistFilledIcon,
  Share as ShareIcon,
  LocalShipping as ShippingIcon,
  VerifiedUser as WarrantyIcon,
  Replay as ReturnIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import MainLayout from '@/components/layout/MainLayout';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { addToCart } from '@/redux/slices/cartSlice';
import { toggleWishlist } from '@/redux/slices/wishlistSlice';
import { showSnackbar } from '@/redux/slices/uiSlice';
import { formatPrice } from '@/utils/formatPrice';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  const product = products.find((p) => p.slug === slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [tabValue, setTabValue] = useState(0);

  if (!product) {
    return (
      <MainLayout>
        <Container sx={{ py: 10, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', mb: 2 }}>
            Product Not Found
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
            The product you&apos;re looking for doesn&apos;t exist or has been removed.
          </Typography>
          <Link href="/products" style={{ textDecoration: 'none' }}>
            <Button variant="contained" sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}>
              Browse All Products
            </Button>
          </Link>
        </Container>
      </MainLayout>
    );
  }

  const isWishlisted = wishlistItems.some((item) => item.id === product.id);
  const related = products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product,
        quantity,
        selectedColor: product.colors[selectedColor]?.name || '',
        selectedSize: product.sizes[0]?.label || '',
      }),
    );
    dispatch(showSnackbar({ message: `${product.name} added to cart`, severity: 'success' }));
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product));
    dispatch(
      showSnackbar({
        message: isWishlisted ? 'Removed from wishlist' : 'Added to wishlist',
        severity: 'success',
      }),
    );
  };

  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Container maxWidth="lg" sx={{ py: 3 }}>
          <Breadcrumbs separator={<ChevronRightIcon fontSize="small" />} sx={{ mb: 3 }}>
            <Link href="/" style={{ textDecoration: 'none', color: '#888' }}>
              <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>Home</Typography>
            </Link>
            <Link href="/products" style={{ textDecoration: 'none', color: '#888' }}>
              <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>Products</Typography>
            </Link>
            <Link href={`/categories/${product.categorySlug}`} style={{ textDecoration: 'none', color: '#888' }}>
              <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>{product.category}</Typography>
            </Link>
            <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
              {product.name}
            </Typography>
          </Breadcrumbs>

          <Grid container spacing={5}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ position: 'relative', aspectRatio: '3/4', borderRadius: 3, overflow: 'hidden', mb: 2, bgcolor: 'grey.100' }}>
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url(${product.images[selectedImage] || product.thumbnail})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transition: 'background-image 0.4s ease',
                  }}
                />
                {product.discount && (
                  <Chip
                    label={`-${product.discount}%`}
                    sx={{
                      position: 'absolute', top: 16, left: 16,
                      bgcolor: 'primary.main', color: '#fff', fontWeight: 700,
                    }}
                  />
                )}
                {product.isNew && (
                  <Chip
                    label="NEW"
                    sx={{
                      position: 'absolute', top: 16, right: 16,
                      bgcolor: '#C9A961', color: '#1A1A1A', fontWeight: 700,
                    }}
                  />
                )}
              </Box>

              <Box sx={{ display: 'flex', gap: 1.5 }}>
                {product.images.map((img, i) => (
                  <Box
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    sx={{
                      width: 80, height: 100, borderRadius: 2, overflow: 'hidden', cursor: 'pointer',
                      border: selectedImage === i ? '2px solid #8B1A1A' : '2px solid transparent',
                      backgroundImage: `url(${img})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      opacity: selectedImage === i ? 1 : 0.7,
                      transition: 'all 0.2s',
                    }}
                  />
                ))}
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="caption" sx={{ color: '#C9A961', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                {product.brand}
              </Typography>
              <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mt: 1, mb: 2 }}>
                {product.name}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Rating value={product.rating} precision={0.1} readOnly sx={{ color: '#C9A961' }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {product.rating} ({product.reviewCount} reviews)
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {formatPrice(product.price)}
                </Typography>
                {product.comparePrice && (
                  <>
                    <Typography variant="h6" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
                      {formatPrice(product.comparePrice)}
                    </Typography>
                    <Chip
                      label={`Save ${product.discount}%`}
                      size="small"
                      sx={{ bgcolor: '#FFF3E0', color: '#E65100', fontWeight: 600 }}
                    />
                  </>
                )}
              </Box>

              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
                {product.shortDescription}
              </Typography>

              {product.colors.length > 0 && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                    Color: {product.colors[selectedColor]?.name}
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    {product.colors.map((color, i) => (
                      <Box
                        key={i}
                        onClick={() => setSelectedColor(i)}
                        sx={{
                          width: 32, height: 32, borderRadius: '50%', bgcolor: color.hex,
                          border: selectedColor === i ? '3px solid #1A1A1A' : '2px solid #ddd',
                          cursor: 'pointer', transition: 'all 0.2s',
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              )}

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: 1 }}>
                  <Button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    sx={{ minWidth: 40, color: 'text.primary' }}
                  >
                    -
                  </Button>
                  <Typography sx={{ px: 2, fontWeight: 600 }}>{quantity}</Typography>
                  <Button
                    onClick={() => setQuantity(quantity + 1)}
                    sx={{ minWidth: 40, color: 'text.primary' }}
                  >
                    +
                  </Button>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleAddToCart}
                  sx={{
                    py: 1.5, fontWeight: 700, fontSize: '0.95rem',
                    bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' },
                    textTransform: 'none', letterSpacing: '0.05em',
                  }}
                >
                  Add to Cart
                </Button>

                <IconButton
                  onClick={handleToggleWishlist}
                  sx={{
                    border: '1px solid #ddd', borderRadius: 1,
                    '&:hover': { bgcolor: 'primary.main', color: '#fff' },
                  }}
                >
                  {isWishlisted ? <WishlistFilledIcon color="error" /> : <WishlistIcon />}
                </IconButton>

                <IconButton sx={{ border: '1px solid #ddd', borderRadius: 1 }}>
                  <ShareIcon />
                </IconButton>
              </Box>

              <Box sx={{ display: 'flex', gap: 3, mb: 4, py: 2, borderTop: '1px solid #eee', borderBottom: '1px solid #eee' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ShippingIcon sx={{ color: '#C9A961', fontSize: '1.2rem' }} />
                  <Typography variant="caption">
                    {product.shippingInfo.freeShipping ? 'Free Shipping' : 'Standard Shipping'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ReturnIcon sx={{ color: '#C9A961', fontSize: '1.2rem' }} />
                  <Typography variant="caption">7-Day Returns</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <WarrantyIcon sx={{ color: '#C9A961', fontSize: '1.2rem' }} />
                  <Typography variant="caption">Secure Payment</Typography>
                </Box>
              </Box>

              <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ mb: 3 }}>
                <Tab label="Description" sx={{ textTransform: 'none', fontWeight: 600 }} />
                <Tab label="Specifications" sx={{ textTransform: 'none', fontWeight: 600 }} />
                <Tab label="Reviews" sx={{ textTransform: 'none', fontWeight: 600 }} />
              </Tabs>

              {tabValue === 0 && (
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                  {product.description}
                  {product.features.length > 0 && (
                    <Box component="ul" sx={{ mt: 2, pl: 2 }}>
                      {product.features.map((f, i) => (
                        <Box component="li" key={i} sx={{ mb: 0.5 }}>
                          {f}
                        </Box>
                      ))}
                    </Box>
                  )}
                </Typography>
              )}

              {tabValue === 1 && (
                <Table size="small">
                  <TableBody>
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <TableRow key={key}>
                        <TableCell sx={{ fontWeight: 600, borderBottom: '1px solid #eee', width: '40%' }}>{key}</TableCell>
                        <TableCell sx={{ borderBottom: '1px solid #eee' }}>{value}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600, borderBottom: '1px solid #eee' }}>SKU</TableCell>
                      <TableCell sx={{ borderBottom: '1px solid #eee' }}>{product.sku}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              )}

              {tabValue === 2 && (
                <Box>
                  {product.reviews.length === 0 ? (
                    <Typography variant="body2" sx={{ color: 'text.secondary', py: 3, textAlign: 'center' }}>
                      No reviews yet. Be the first to review this product!
                    </Typography>
                  ) : (
                    product.reviews.map((review) => (
                      <Box key={review.id} sx={{ mb: 3, pb: 3, borderBottom: '1px solid #eee' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>{review.author}</Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>{review.date}</Typography>
                        </Box>
                        <Rating value={review.rating} readOnly size="small" sx={{ color: '#C9A961', mb: 1 }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>{review.title}</Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>{review.comment}</Typography>
                        {review.verified && (
                          <Chip label="Verified Purchase" size="small" sx={{ mt: 1, bgcolor: '#E8F5E9', color: '#2E7D32', fontSize: '0.7rem' }} />
                        )}
                      </Box>
                    ))
                  )}
                </Box>
              )}
            </Grid>
          </Grid>

          {related.length > 0 && (
            <Box sx={{ mt: 8, mb: 5 }}>
              <Divider sx={{ mb: 5 }} />
              <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 4 }}>
                You May Also Like
              </Typography>
              <Grid container spacing={3}>
                {related.map((p) => (
                  <Grid key={p.id} size={{ xs: 12, sm: 6, md: 3 }}>
                    <ProductCard product={p} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Container>
      </Box>
    </MainLayout>
  );
}

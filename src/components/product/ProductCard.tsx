'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Box, Typography, IconButton, Rating, Chip, Tooltip } from '@mui/material';
import {
  FavoriteBorder as WishlistIcon,
  Favorite as WishlistFilledIcon,
  Visibility as QuickViewIcon,
  ShoppingBag as CartIcon,
} from '@mui/icons-material';
import type { Product } from '@/types';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { toggleWishlist } from '@/redux/slices/wishlistSlice';
import { addToCart } from '@/redux/slices/cartSlice';
import { showSnackbar } from '@/redux/slices/uiSlice';
import { formatPrice } from '@/utils/formatPrice';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(
      addToCart({
        product,
        quantity: 1,
        selectedColor: product.colors[0]?.name || '',
        selectedSize: product.sizes[0]?.label || '',
      }),
    );
    dispatch(showSnackbar({ message: `${product.name} added to cart`, severity: 'success' }));
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(toggleWishlist(product));
    dispatch(
      showSnackbar({
        message: isWishlisted ? 'Removed from wishlist' : 'Added to wishlist',
        severity: 'success',
      }),
    );
  };

  const currentImage = isHovered && product.hoverImage ? product.hoverImage : product.thumbnail;

  return (
    <Box
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{ position: 'relative' }}
    >
      <Link href={`/products/${product.slug}`} style={{ textDecoration: 'none' }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 3,
            bgcolor: 'grey.100',
            aspectRatio: '3/4',
            '&:hover .product-img': {
              transform: 'scale(1.08)',
            },
          }}
        >
          <Box
            className="product-img"
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${currentImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
          />

          {product.discount && (
            <Chip
              label={`-${product.discount}%`}
              size="small"
              sx={{
                position: 'absolute',
                top: 12,
                left: 12,
                bgcolor: 'primary.main',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.6875rem',
                height: 24,
                zIndex: 1,
              }}
            />
          )}

          {product.isNew && (
            <Chip
              label="NEW"
              size="small"
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                bgcolor: '#C9A961',
                color: '#1A1A1A',
                fontWeight: 700,
                fontSize: '0.625rem',
                height: 24,
                zIndex: 1,
              }}
            />
          )}

          <Box
            sx={{
              position: 'absolute',
              right: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              opacity: isHovered ? 1 : 0,
              transition: 'all 0.3s ease',
              zIndex: 2,
            }}
          >
            <Tooltip title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'} placement="left">
              <IconButton
                onClick={handleToggleWishlist}
                sx={{
                  bgcolor: 'white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  '&:hover': { bgcolor: 'primary.main', color: '#FFF' },
                  width: 36,
                  height: 36,
                }}
              >
                {isWishlisted ? (
                  <WishlistFilledIcon sx={{ fontSize: '1rem', color: 'error.main' }} />
                ) : (
                  <WishlistIcon sx={{ fontSize: '1rem' }} />
                )}
              </IconButton>
            </Tooltip>
            <Tooltip title="Quick View" placement="left">
              <IconButton
                sx={{
                  bgcolor: 'white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  '&:hover': { bgcolor: 'primary.main', color: '#FFF' },
                  width: 36,
                  height: 36,
                }}
              >
                <QuickViewIcon sx={{ fontSize: '1rem' }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Add to Cart" placement="left">
              <IconButton
                onClick={handleAddToCart}
                sx={{
                  bgcolor: 'primary.main',
                  color: '#FFF',
                  boxShadow: '0 2px 8px rgba(139,26,26,0.3)',
                  '&:hover': { bgcolor: 'primary.dark' },
                  width: 36,
                  height: 36,
                }}
              >
                <CartIcon sx={{ fontSize: '1rem' }} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Link>

      <Box sx={{ mt: 1.5, px: 0.5 }}>
        <Typography
          variant="caption"
          sx={{
            color: 'gold.dark',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontSize: '0.625rem',
          }}
        >
          {product.brand}
        </Typography>

        <Link href={`/products/${product.slug}`} style={{ textDecoration: 'none' }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: 'text.primary',
              mt: 0.25,
              lineHeight: 1.4,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              transition: 'color 0.2s',
              fontFamily: '"Raleway", sans-serif',
              fontSize: '0.8125rem',
              '&:hover': { color: 'primary.main' },
            }}
          >
            {product.name}
          </Typography>
        </Link>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
          <Rating
            value={product.rating}
            precision={0.1}
            readOnly
            size="small"
            sx={{
              '& .MuiRating-iconFilled': { color: '#C9A961' },
              fontSize: '0.875rem',
            }}
          />
          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.6875rem' }}>
            ({product.reviewCount})
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 0.5 }}>
          <Typography
            variant="body1"
            sx={{
              fontWeight: 700,
              color: 'primary.main',
              fontFamily: '"Raleway", sans-serif',
            }}
          >
            {formatPrice(product.price)}
          </Typography>
          {product.comparePrice && (
            <Typography
              variant="body2"
              sx={{
                textDecoration: 'line-through',
                color: 'text.secondary',
                fontSize: '0.8125rem',
              }}
            >
              {formatPrice(product.comparePrice)}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
}

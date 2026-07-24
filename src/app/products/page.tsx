'use client';

import { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Chip,
  Pagination,
  Drawer,
  IconButton,
  useMediaQuery,
  useTheme,
  Slider,
} from '@mui/material';
import { Search as SearchIcon, FilterList as FilterIcon, Close as CloseIcon } from '@mui/icons-material';
import MainLayout from '@/components/layout/MainLayout';
import ProductCard from '@/components/product/ProductCard';
import SectionHeader from '@/components/common/SectionHeader';
import { products, categories } from '@/data/products';

const ITEMS_PER_PAGE = 9;

export default function ProductsPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');
  const [priceRange, setPriceRange] = useState<number[]>([0, 25000]);
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }

    if (category !== 'all') {
      result = result.filter((p) => p.categorySlug === category);
    }

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [search, category, sort, priceRange]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const filterContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <TextField
        placeholder="Search sarees..."
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        size="small"
        slotProps={{
          input: {
            startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>,
          },
        }}
        fullWidth
      />

      <FormControl size="small" fullWidth>
        <InputLabel>Category</InputLabel>
        <Select value={category} label="Category" onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <MenuItem value="all">All Categories</MenuItem>
          {categories.map((c) => (
            <MenuItem key={c.id} value={c.slug}>{c.name}</MenuItem>
          ))}
        </Select>
      </FormControl>

      <Box>
        <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
          Price Range: ₹{priceRange[0].toLocaleString('en-IN')} - ₹{priceRange[1].toLocaleString('en-IN')}
        </Typography>
        <Slider
          value={priceRange}
          onChange={(_, v) => setPriceRange(v as number[])}
          valueLabelDisplay="auto"
          min={0}
          max={25000}
          step={500}
          sx={{ color: 'primary.main' }}
        />
      </Box>

      <FormControl size="small" fullWidth>
        <InputLabel>Sort By</InputLabel>
        <Select value={sort} label="Sort By" onChange={(e) => setSort(e.target.value)}>
          <MenuItem value="featured">Featured</MenuItem>
          <MenuItem value="newest">Newest</MenuItem>
          <MenuItem value="price-low">Price: Low to High</MenuItem>
          <MenuItem value="price-high">Price: High to Low</MenuItem>
          <MenuItem value="rating">Top Rated</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );

  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg">
            <Typography
              variant="h3"
              sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700, mb: 1 }}
            >
              Our Collection
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Discover our curated selection of premium sarees
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Showing {paginated.length} of {filtered.length} results
            </Typography>
            {isMobile && (
              <IconButton onClick={() => setMobileFilterOpen(true)}>
                <FilterIcon />
              </IconButton>
            )}
          </Box>

          <Box sx={{ display: 'flex', gap: 4 }}>
            {!isMobile && (
              <Box sx={{ width: 260, flexShrink: 0 }}>
                {filterContent}
              </Box>
            )}

            <Box sx={{ flex: 1 }}>
              {paginated.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1 }}>
                    No sarees found
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Try adjusting your filters or search terms
                  </Typography>
                </Box>
              ) : (
                <>
                  <Grid container spacing={3}>
                    {paginated.map((product) => (
                      <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
                        <ProductCard product={product} />
                      </Grid>
                    ))}
                  </Grid>

                  {totalPages > 1 && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                      <Pagination
                        count={totalPages}
                        page={page}
                        onChange={(_, p) => setPage(p)}
                        color="primary"
                        size="large"
                        sx={{
                          '& .MuiPaginationItem-root': {
                            fontFamily: '"Raleway", sans-serif',
                          },
                        }}
                      />
                    </Box>
                  )}
                </>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      <Drawer
        anchor="left"
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        slotProps={{ paper: { sx: { p: 3, width: 300 } } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700 }}>
            Filters
          </Typography>
          <IconButton onClick={() => setMobileFilterOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        {filterContent}
      </Drawer>
    </MainLayout>
  );
}

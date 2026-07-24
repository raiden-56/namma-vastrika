'use client';

import { Box, Container, Typography, Grid, Card, CardContent, CardMedia, Chip, Avatar, Pagination } from '@mui/material';
import { AccessTime as TimeIcon } from '@mui/icons-material';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import { blogPosts } from '@/data/products';

export default function BlogPage() {
  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Box sx={{ bgcolor: '#1A1A1A', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg">
            <Typography
              variant="h3"
              sx={{ fontFamily: '"Playfair Display", serif', color: '#fff', fontWeight: 700, mb: 1 }}
            >
              Our Blog
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              Insights, guides, and stories from the world of Indian textiles
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Grid container spacing={4}>
            {blogPosts.map((post) => (
              <Grid key={post.id} size={{ xs: 12, md: post.featured ? 12 : 6 }}>
                <Link href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                  <Card
                    sx={{
                      display: post.featured ? { md: 'flex' } : 'block',
                      height: '100%',
                      borderRadius: 3,
                      overflow: 'hidden',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                      transition: 'all 0.3s',
                      '&:hover': { boxShadow: '0 8px 30px rgba(0,0,0,0.12)', transform: 'translateY(-4px)' },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={post.image}
                      alt={post.title}
                      sx={{
                        width: post.featured ? { md: '50%' } : '100%',
                        height: post.featured ? { md: 'auto' } : 200,
                        objectFit: 'cover',
                      }}
                    />
                    <CardContent sx={{ p: { xs: 3, md: 4 }, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        <Chip
                          label={post.category.name}
                          size="small"
                          sx={{
                            bgcolor: '#FFF3E0',
                            color: '#8B1A1A',
                            fontWeight: 600,
                            fontSize: '0.7rem',
                          }}
                        />
                        {post.featured && (
                          <Chip
                            label="Featured"
                            size="small"
                            sx={{
                              bgcolor: '#C9A961',
                              color: '#1A1A1A',
                              fontWeight: 600,
                              fontSize: '0.7rem',
                            }}
                          />
                        )}
                      </Box>

                      <Typography
                        variant="h5"
                        sx={{
                          fontFamily: '"Playfair Display", serif',
                          fontWeight: 700,
                          mb: 1.5,
                          lineHeight: 1.3,
                        }}
                      >
                        {post.title}
                      </Typography>

                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.7, flex: 1 }}>
                        {post.excerpt}
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#8B1A1A', fontSize: '0.8rem' }}>
                            {post.author.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="caption" sx={{ fontWeight: 600, display: 'block' }}>
                              {post.author.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                              {post.author.role}
                            </Typography>
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                          <TimeIcon sx={{ fontSize: '0.9rem' }} />
                          <Typography variant="caption">{post.readTime} min read</Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </MainLayout>
  );
}

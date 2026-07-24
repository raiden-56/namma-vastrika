'use client';

import { useParams } from 'next/navigation';
import { Box, Container, Typography, Chip, Avatar, Breadcrumbs, Stack } from '@mui/material';
import { AccessTime as TimeIcon, ChevronRight as ChevronRightIcon } from '@mui/icons-material';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import { blogPosts } from '@/data/products';

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <MainLayout>
        <Container sx={{ py: 10, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontFamily: '"Playfair Display", serif', mb: 2 }}>
            Post Not Found
          </Typography>
          <Link href="/blog" style={{ textDecoration: 'none' }}>
            <Typography sx={{ color: 'primary.main', '&:hover': { textDecoration: 'underline' } }}>
              Back to Blog
            </Typography>
          </Link>
        </Container>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box sx={{ bgcolor: '#FEFCF9', minHeight: '100vh' }}>
        <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
          <Breadcrumbs separator={<ChevronRightIcon fontSize="small" />} sx={{ mb: 4 }}>
            <Link href="/" style={{ textDecoration: 'none', color: '#888' }}>
              <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>Home</Typography>
            </Link>
            <Link href="/blog" style={{ textDecoration: 'none', color: '#888' }}>
              <Typography variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>Blog</Typography>
            </Link>
            <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
              {post.title}
            </Typography>
          </Breadcrumbs>

          <Chip
            label={post.category.name}
            sx={{ mb: 2, bgcolor: '#FFF3E0', color: '#8B1A1A', fontWeight: 600 }}
          />

          <Typography
            variant="h3"
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 700,
              lineHeight: 1.3,
              mb: 3,
            }}
          >
            {post.title}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4, flexWrap: 'wrap' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar sx={{ width: 40, height: 40, bgcolor: '#8B1A1A' }}>
                {post.author.name.charAt(0)}
              </Avatar>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{post.author.name}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>{post.author.role}</Typography>
              </Box>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>|</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>{post.publishedAt}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>|</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
              <TimeIcon sx={{ fontSize: '1rem' }} />
              <Typography variant="body2">{post.readTime} min read</Typography>
            </Box>
          </Box>

          <Box sx={{ width: '100%', aspectRatio: '16/8', borderRadius: 3, overflow: 'hidden', mb: 5, backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />

          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
            {post.excerpt}
          </Typography>

          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2, mb: 3 }}>
            {post.content || 'This is a preview of the full blog post. The complete article with detailed insights, images, and expert guidance is coming soon. Stay tuned for the full content that will help you make informed decisions about your saree collection.'}
          </Typography>

          <Box sx={{ display: 'flex', gap: 1, mt: 4, pt: 3, borderTop: '1px solid #eee' }}>
            {post.tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ textTransform: 'capitalize' }} />
            ))}
          </Box>
        </Container>
      </Box>
    </MainLayout>
  );
}

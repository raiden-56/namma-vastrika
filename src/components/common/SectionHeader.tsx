'use client';

import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { fadeInUp, viewportOnce } from '@/animations';

const MotionBox = motion.create(Box);

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
  goldLine?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  alignment = 'center',
  goldLine = true,
}: SectionHeaderProps) {
  return (
    <MotionBox
      {...fadeInUp}
      viewport={viewportOnce}
      sx={{
        textAlign: alignment,
        mb: { xs: 4, md: 6 },
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontFamily: '"Playfair Display", serif',
          fontWeight: 700,
          color: 'text.primary',
          mb: subtitle ? 1.5 : 1,
          fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.75rem' },
        }}
      >
        {title}
      </Typography>
      {goldLine && (
        <Box
          sx={{
            width: 60,
            height: 3,
            background: 'linear-gradient(90deg, #C9A961, #B8944D)',
            borderRadius: 2,
            mx: alignment === 'center' ? 'auto' : 0,
            mb: subtitle ? 2 : 0,
          }}
        />
      )}
      {subtitle && (
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            maxWidth: 600,
            mx: alignment === 'center' ? 'auto' : 0,
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </MotionBox>
  );
}

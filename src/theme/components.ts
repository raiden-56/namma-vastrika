import type { Components, Theme } from '@mui/material/styles';
import { palette } from './palette';

export const components: Components<Theme> = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 4,
        padding: '10px 28px',
        fontSize: '0.875rem',
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase' as const,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-1px)',
          boxShadow: '0 4px 20px rgba(139, 26, 26, 0.3)',
        },
      },
      contained: {
        background: `linear-gradient(135deg, ${palette.primary.main} 0%, ${palette.primary.dark} 100%)`,
        color: '#FFFFFF',
        '&:hover': {
          background: `linear-gradient(135deg, ${palette.primary.light} 0%, ${palette.primary.main} 100%)`,
        },
      },
      outlined: {
        border: `1px solid ${palette.primary.main}`,
        color: palette.primary.main,
        '&:hover': {
          background: palette.primary.main,
          color: '#FFFFFF',
          border: `1px solid ${palette.primary.main}`,
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        boxShadow: '0 2px 20px rgba(0, 0, 0, 0.06)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        '&:hover': {
          boxShadow: '0 8px 40px rgba(0, 0, 0, 0.12)',
          transform: 'translateY(-4px)',
        },
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: 12,
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 20,
        fontWeight: 500,
        letterSpacing: '0.03em',
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 8,
          transition: 'all 0.3s ease',
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: palette.gold.main,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: palette.primary.main,
            borderWidth: 2,
          },
        },
      },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        borderRadius: 50,
        transition: 'all 0.3s ease',
        '&:hover': {
          background: `rgba(139, 26, 26, 0.08)`,
          color: palette.primary.main,
        },
      },
    },
  },
  MuiLink: {
    styleOverrides: {
      root: {
        transition: 'all 0.3s ease',
        '&:hover': {
          color: palette.primary.main,
        },
      },
    },
  },
  MuiBadge: {
    styleOverrides: {
      badge: {
        backgroundColor: palette.primary.main,
        color: '#FFFFFF',
        fontWeight: 600,
        fontSize: '0.6875rem',
      },
    },
  },
};

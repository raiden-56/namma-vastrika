'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  AppBar,
  Toolbar,
  Box,
  Container,
  IconButton,
  Badge,
  Typography,
  InputBase,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Collapse,
  Divider,
  alpha,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Search as SearchIcon,
  FavoriteBorder as WishlistIcon,
  ShoppingBagOutlined as CartIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  PersonOutlined as PersonIcon,
  KeyboardArrowDown,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppSelector } from '@/hooks';
import { MAIN_NAVIGATION } from '@/constants/navigation';

const MotionBox = motion.create(Box);

interface MegaMenuState {
  open: boolean;
  label: string;
  columns: { title: string; items: { label: string; href: string; description?: string }[] }[];
}

export default function Header() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState<MegaMenuState>({
    open: false,
    label: '',
    columns: [],
  });
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMegaMenuEnter = useCallback(
    (label: string, columns: MegaMenuState['columns']) => {
      if (!isMobile) {
        setMegaMenu({ open: true, label, columns });
      }
    },
    [isMobile],
  );

  const handleMegaMenuLeave = useCallback(() => {
    setMegaMenu({ open: false, label: '', columns: [] });
  }, []);

  const toggleMobileExpand = (label: string) => {
    setExpandedMobile(expandedMobile === label ? null : label);
  };

  const headerBg = scrolled
    ? 'rgba(255, 255, 255, 0.98)'
    : 'rgba(254, 252, 249, 0.95)';

  const borderColor = scrolled
    ? 'rgba(201, 169, 97, 0.15)'
    : 'transparent';

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: headerBg,
          backdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${borderColor}`,
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: theme.zIndex.appBar,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              justifyContent: 'space-between',
              height: { xs: 64, md: 76 },
              py: 0,
            }}
          >
            {isMobile && (
              <IconButton
                edge="start"
                onClick={() => setMobileOpen(true)}
                sx={{ color: 'text.primary' }}
                aria-label="Open menu"
              >
                <MenuIcon />
              </IconButton>
            )}

            <Link href="/" style={{ textDecoration: 'none' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: '"Playfair Display", Georgia, serif',
                    fontWeight: 700,
                    color: 'primary.main',
                    fontSize: { xs: '1.5rem', md: '1.875rem' },
                    letterSpacing: '0.04em',
                  }}
                >
                  Vastra
                </Typography>
                <Box
                  sx={{
                    width: { xs: 20, md: 30 },
                    height: 2,
                    background: 'linear-gradient(90deg, #C9A961, transparent)',
                    display: { xs: 'none', sm: 'block' },
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{
                    display: { xs: 'none', sm: 'block' },
                    color: 'text.secondary',
                    fontFamily: '"Raleway", sans-serif',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    fontSize: '0.625rem',
                  }}
                >
                  Premium Indian Sarees
                </Typography>
              </Box>
            </Link>

            {!isMobile && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  ml: 6,
                }}
              >
                {MAIN_NAVIGATION.map((item) => (
                  <Box
                    key={item.label}
                    onMouseEnter={() =>
                      item.megaMenu &&
                      handleMegaMenuEnter(item.label, item.megaMenu.columns)
                    }
                    onMouseLeave={handleMegaMenuLeave}
                  >
                    <Link href={item.href} style={{ textDecoration: 'none' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                          px: 2,
                          py: 1,
                          color: megaMenu.open && megaMenu.label === item.label
                            ? 'primary.main'
                            : 'text.primary',
                          fontSize: '0.8125rem',
                          fontWeight: 500,
                          fontFamily: '"Raleway", sans-serif',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          transition: 'color 0.3s ease',
                          borderBottom: megaMenu.open && megaMenu.label === item.label
                            ? '2px solid #8B1A1A'
                            : '2px solid transparent',
                          '&:hover': {
                            color: 'primary.main',
                          },
                        }}
                      >
                        {item.label}
                        {item.megaMenu && (
                          <KeyboardArrowDown
                            sx={{
                              fontSize: '1rem',
                              transition: 'transform 0.3s ease',
                              transform:
                                megaMenu.open && megaMenu.label === item.label
                                  ? 'rotate(180deg)'
                                  : 'none',
                            }}
                          />
                        )}
                      </Box>
                    </Link>
                  </Box>
                ))}
              </Box>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, md: 1 } }}>
              <IconButton
                onClick={() => setSearchOpen(!searchOpen)}
                sx={{
                  color: 'text.primary',
                  '&:hover': { color: 'primary.main' },
                }}
                aria-label="Search"
              >
                <SearchIcon sx={{ fontSize: { xs: '1.25rem', md: '1.375rem' } }} />
              </IconButton>

              <IconButton
                component={Link}
                href="/wishlist"
                sx={{
                  color: 'text.primary',
                  display: { xs: 'none', sm: 'flex' },
                  '&:hover': { color: 'primary.main' },
                }}
                aria-label="Wishlist"
              >
                <Badge badgeContent={wishlistItems.length} color="secondary">
                  <WishlistIcon sx={{ fontSize: '1.375rem' }} />
                </Badge>
              </IconButton>

              <IconButton
                component={Link}
                href="/cart"
                sx={{ color: 'text.primary', '&:hover': { color: 'primary.main' } }}
                aria-label="Shopping cart"
              >
                <Badge badgeContent={cartCount} color="secondary">
                  <CartIcon sx={{ fontSize: '1.375rem' }} />
                </Badge>
              </IconButton>

              <IconButton
                sx={{
                  color: 'text.primary',
                  display: { xs: 'none', md: 'flex' },
                  '&:hover': { color: 'primary.main' },
                }}
                aria-label="Account"
              >
                <PersonIcon sx={{ fontSize: '1.375rem' }} />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>

        <AnimatePresence>
          {searchOpen && (
            <MotionBox
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              sx={{ overflow: 'hidden', borderTop: '1px solid', borderColor: 'divider' }}
            >
              <Container maxWidth="md" sx={{ py: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    bgcolor: alpha(theme.palette.primary.main, 0.04),
                    borderRadius: 3,
                    px: 3,
                    py: 1.5,
                    border: '1px solid',
                    borderColor: alpha(theme.palette.primary.main, 0.1),
                  }}
                >
                  <SearchIcon sx={{ color: 'text.secondary' }} />
                  <InputBase
                    autoFocus
                    placeholder="Search for sarees, fabrics, occasions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{
                      flex: 1,
                      fontFamily: '"Raleway", sans-serif',
                      fontSize: '0.9375rem',
                    }}
                  />
                  <IconButton size="small" onClick={() => setSearchOpen(false)}>
                    <CloseIcon sx={{ fontSize: '1rem' }} />
                  </IconButton>
                </Box>
              </Container>
            </MotionBox>
          )}
        </AnimatePresence>
      </AppBar>

      <AnimatePresence>
        {megaMenu.open && !isMobile && (
          <MotionBox
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            sx={{
              position: 'fixed',
              top: 76,
              left: 0,
              right: 0,
              zIndex: 1300,
              bgcolor: 'white',
              boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
              borderTop: '1px solid',
              borderColor: alpha(theme.palette.gold.main, 0.2),
            }}
            onMouseEnter={() => setMegaMenu({ ...megaMenu, open: true })}
            onMouseLeave={handleMegaMenuLeave}
          >
            <Container maxWidth="xl" sx={{ py: 5 }}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${megaMenu.columns.length}, 1fr)`,
                  gap: 4,
                }}
              >
                {megaMenu.columns.map((column) => (
                  <Box key={column.title}>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700,
                        color: 'primary.main',
                        mb: 2,
                        pb: 1,
                        borderBottom: '2px solid',
                        borderColor: 'gold.main',
                        fontFamily: '"Playfair Display", serif',
                      }}
                    >
                      {column.title}
                    </Typography>
                    <List disablePadding>
                      {column.items.map((subItem) => (
                        <ListItem key={subItem.label} disablePadding sx={{ mb: 0.5 }}>
                          <Link
                            href={subItem.href}
                            style={{ textDecoration: 'none', width: '100%' }}
                            onClick={handleMegaMenuLeave}
                          >
                            <Box sx={{ py: 0.75 }}>
                              <Typography
                                variant="body2"
                                sx={{
                                  fontWeight: 500,
                                  color: 'text.primary',
                                  transition: 'color 0.2s',
                                  '&:hover': { color: 'primary.main', pl: 0.5 },
                                }}
                              >
                                {subItem.label}
                              </Typography>
                              {subItem.description && (
                                <Typography
                                  variant="caption"
                                  sx={{ color: 'text.secondary' }}
                                >
                                  {subItem.description}
                                </Typography>
                              )}
                            </Box>
                          </Link>
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                ))}
              </Box>
            </Container>
          </MotionBox>
        )}
      </AnimatePresence>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: '85%',
              maxWidth: 360,
              bgcolor: 'background.default',
            },
          },
        }}
      >
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                color: 'primary.main',
              }}
            >
              Vastra
            </Typography>
            <IconButton onClick={() => setMobileOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2, borderColor: alpha(theme.palette.gold.main, 0.2) }} />

          <List>
            {MAIN_NAVIGATION.map((item) => (
              <Box key={item.label}>
                <ListItem
                  disablePadding
                  sx={{
                    py: 0.5,
                  }}
                >
                  {item.megaMenu ? (
                    <Box sx={{ display: 'flex', width: '100%', alignItems: 'center' }}>
                      <Link
                        href={item.href}
                        style={{ textDecoration: 'none', flex: 1 }}
                        onClick={() => setMobileOpen(false)}
                      >
                        <ListItemText
                          primary={item.label}
                          slotProps={{
                            primary: {
                              sx: {
                                fontWeight: 600,
                                fontFamily: '"Raleway", sans-serif',
                                letterSpacing: '0.05em',
                                textTransform: 'uppercase',
                                fontSize: '0.875rem',
                              },
                            },
                          }}
                        />
                      </Link>
                      <IconButton size="small" onClick={() => toggleMobileExpand(item.label)}>
                        {expandedMobile === item.label ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                      </IconButton>
                    </Box>
                  ) : (
                    <Link
                      href={item.href}
                      style={{ textDecoration: 'none', width: '100%' }}
                      onClick={() => setMobileOpen(false)}
                    >
                      <ListItemText
                        primary={item.label}
                        slotProps={{
                          primary: {
                            sx: {
                              fontWeight: 600,
                              fontFamily: '"Raleway", sans-serif',
                              letterSpacing: '0.05em',
                              textTransform: 'uppercase',
                              fontSize: '0.875rem',
                            },
                          },
                        }}
                      />
                    </Link>
                  )}
                </ListItem>

                {item.megaMenu && (
                  <Collapse in={expandedMobile === item.label} timeout="auto">
                    <List disablePadding sx={{ pl: 2 }}>
                      {item.megaMenu.columns.map((col) => (
                        <Box key={col.title}>
                          <Typography
                            variant="caption"
                            sx={{
                              fontWeight: 700,
                              color: 'primary.main',
                              display: 'block',
                              py: 1,
                              textTransform: 'uppercase',
                              letterSpacing: '0.1em',
                            }}
                          >
                            {col.title}
                          </Typography>
                          {col.items.map((subItem) => (
                            <ListItem key={subItem.label} disablePadding sx={{ py: 0.25 }}>
                              <Link
                                href={subItem.href}
                                style={{ textDecoration: 'none' }}
                                onClick={() => setMobileOpen(false)}
                              >
                                <ListItemText
                                  primary={subItem.label}
                                  slotProps={{
                                    primary: {
                                      sx: { fontSize: '0.8125rem' },
                                    },
                                  }}
                                />
                              </Link>
                            </ListItem>
                          ))}
                        </Box>
                      ))}
                    </List>
                  </Collapse>
                )}
              </Box>
            ))}
          </List>

          <Divider sx={{ my: 3, borderColor: alpha(theme.palette.gold.main, 0.2) }} />

          <Box sx={{ display: 'flex', gap: 2 }}>
            <IconButton
              component={Link}
              href="/wishlist"
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                flex: 1,
                flexDirection: 'column',
                py: 1.5,
                gap: 0.5,
              }}
              onClick={() => setMobileOpen(false)}
            >
              <WishlistIcon />
              <Typography variant="caption">Wishlist</Typography>
            </IconButton>
            <IconButton
              component={Link}
              href="/cart"
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                flex: 1,
                flexDirection: 'column',
                py: 1.5,
                gap: 0.5,
              }}
              onClick={() => setMobileOpen(false)}
            >
              <CartIcon />
              <Typography variant="caption">Cart ({cartCount})</Typography>
            </IconButton>
          </Box>
        </Box>
      </Drawer>

      <Box sx={{ height: { xs: 64, md: 76 } }} />
    </>
  );
}

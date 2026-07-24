'use client';

import { useState, useEffect, useCallback } from 'react';
import { Box, Typography, Button, Container, IconButton, alpha } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import type SwiperClass from 'swiper';
import {
  ArrowForward as ArrowIcon,
  ArrowBack as PrevIcon,
  ArrowForward as NextIcon,
  PlayArrow as PlayIcon,
} from '@mui/icons-material';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

import type { Variants } from 'framer-motion';

const MotionBox = motion.create(Box);

const heroSlides = [
  {
    id: 1,
    tag: 'Premium Indian Sarees',
    titleLine1: 'The Art of',
    titleLine2: 'Timeless\nElegance',
    subtitle: 'Discover handcrafted sarees woven with centuries of heritage',
    cta: 'Explore Collection',
    href: '/products',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1920&h=1080&fit=crop',
    accent: '#C9A961',
  },
  {
    id: 2,
    tag: 'Wedding Season',
    titleLine1: 'Bridal',
    titleLine2: 'Luxury\nCollection',
    subtitle: 'Exquisite silk sarees for your most cherished moments',
    cta: 'Shop Bridal',
    href: '/categories/wedding-sarees',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1920&h=1080&fit=crop',
    accent: '#D4BA7A',
  },
  {
    id: 3,
    tag: 'Just Dropped',
    titleLine1: 'New Season',
    titleLine2: 'Arrivals',
    subtitle: 'Fresh designs, premium fabrics, stunning craftsmanship',
    cta: 'Shop New Arrivals',
    href: '/products?sort=newest',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1920&h=1080&fit=crop',
    accent: '#E5D5B0',
  },
];

const contentVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  exit: { opacity: 0, transition: { duration: 0.3, staggerChildren: 0.06, staggerDirection: -1 } },
};

const itemUp: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
  exit: { opacity: 0, y: -15, transition: { duration: 0.3 } },
};

const lineReveal: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.8,
      delay: 0.3,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
  exit: { scaleX: 0, opacity: 0, transition: { duration: 0.2 } },
};

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const [autoplayProgress, setAutoplayProgress] = useState(0);

  const handleSlideChange = useCallback((s: SwiperClass) => {
    setActiveIndex(s.realIndex);
    setAnimKey((k) => k + 1);
    setAutoplayProgress(0);
  }, []);

  useEffect(() => {
    if (!swiper) return;
    let start = Date.now();
    const delay = 6000;
    const tick = () => {
      const elapsed = (Date.now() - start) % delay;
      setAutoplayProgress((elapsed / delay) * 100);
    };
    const id = setInterval(tick, 40);
    swiper.on('slideChange', () => {
      start = Date.now();
    });
    return () => clearInterval(id);
  }, [swiper]);

  return (
    <Box
      sx={{
        position: 'relative',
        height: { xs: '85vh', md: '92vh' },
        overflow: 'hidden',
        bgcolor: '#0A0A0A',
      }}
    >
      {/* ============ SLIDES ============ */}
      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        navigation={{ nextEl: '.hero-next', prevEl: '.hero-prev' }}
        loop
        speed={1400}
        onSwiper={setSwiper}
        onSlideChange={handleSlideChange}
        style={{ height: '100%' }}
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
              {/* Ken Burns bg */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: '-5%',
                  width: '110%',
                  height: '110%',
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 30%',
                  animation: 'kenBurns 10s ease-in-out infinite alternate',
                  '@keyframes kenBurns': {
                    '0%': { transform: 'scale(1) translate(0, 0)' },
                    '100%': { transform: 'scale(1.1) translate(-0.5%, -1%)' },
                  },
                }}
              />

              {/* Overlays */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(135deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.2) 100%)',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)',
                }}
              />

              <Container
                maxWidth="lg"
                sx={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <Box sx={{ maxWidth: 720, ml: 5 }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`slide-${animKey}-${activeIndex}`}
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      {/* Tag pill */}
                      <motion.div variants={itemUp}>
                        <Box
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 1.2,
                            mb: 3,
                            px: 2.5,
                            py: 0.8,
                            border: `1px solid ${alpha(slide.accent, 0.3)}`,
                            borderRadius: 50,
                            bgcolor: alpha(slide.accent, 0.06),
                            backdropFilter: 'blur(8px)',
                          }}
                        >
                          <Box
                            sx={{
                              width: 5,
                              height: 5,
                              borderRadius: '50%',
                              bgcolor: slide.accent,
                              boxShadow: `0 0 8px ${slide.accent}`,
                            }}
                          />
                          <Typography
                            variant="caption"
                            sx={{
                              color: slide.accent,
                              fontWeight: 700,
                              letterSpacing: '0.22em',
                              textTransform: 'uppercase',
                              fontSize: '0.6875rem',
                            }}
                          >
                            {slide.tag}
                          </Typography>
                        </Box>
                      </motion.div>

                      {/* Title line 1 */}
                      <motion.div variants={itemUp}>
                        <Typography
                          sx={{
                            color: alpha('#FFFFFF', 0.6),
                            fontFamily: '"Cormorant Garamond", serif',
                            fontSize: { xs: '1.25rem', md: '1.75rem' },
                            fontWeight: 300,
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            mb: 0.5,
                          }}
                        >
                          {slide.titleLine1}
                        </Typography>
                      </motion.div>

                      {/* Title line 2 */}
                      <motion.div variants={itemUp}>
                        <Typography
                          variant="h1"
                          sx={{
                            color: '#FFFFFF',
                            fontWeight: 800,
                            fontSize: { xs: '3rem', sm: '4rem', md: '5rem', lg: '6rem' },
                            lineHeight: 1,
                            mb: 1,
                            whiteSpace: 'pre-line',
                            textShadow: '0 4px 40px rgba(0,0,0,0.4)',
                          }}
                        >
                          {slide.titleLine2}
                        </Typography>
                      </motion.div>

                      {/* Gold accent line */}
                      <motion.div
                        variants={lineReveal}
                        style={{ transformOrigin: 'left', marginBottom: 24, marginTop: 16 }}
                      >
                        <Box
                          sx={{
                            height: 2,
                            width: 80,
                            background: `linear-gradient(90deg, ${slide.accent}, transparent)`,
                          }}
                        />
                      </motion.div>

                      {/* Subtitle */}
                      <motion.div variants={itemUp}>
                        <Typography
                          variant="body1"
                          sx={{
                            color: alpha('#FFFFFF', 0.75),
                            fontSize: { xs: '0.9375rem', md: '1.125rem' },
                            mb: 4.5,
                            maxWidth: 480,
                            lineHeight: 1.85,
                            fontWeight: 300,
                          }}
                        >
                          {slide.subtitle}
                        </Typography>
                      </motion.div>

                      {/* CTA row */}
                      <motion.div variants={itemUp}>
                        <Box
                          sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}
                        >
                          <Link href={slide.href} style={{ textDecoration: 'none' }}>
                            <Button
                              endIcon={
                                <ArrowIcon
                                  sx={{
                                    fontSize: '1.1rem !important',
                                    transition: 'transform 0.3s',
                                    '.MuiButton-endIcon &': { transition: 'transform 0.3s' },
                                  }}
                                />
                              }
                              sx={{
                                px: 4.5,
                                py: 1.6,
                                fontSize: '0.8125rem',
                                borderRadius: 0,
                                background: 'linear-gradient(135deg, #C9A961 0%, #B8944D 100%)',
                                color: '#1A1A1A',
                                fontWeight: 700,
                                letterSpacing: '0.12em',
                                textTransform: 'uppercase',
                                position: 'relative',
                                overflow: 'hidden',
                                boxShadow: '0 4px 24px rgba(201,169,97,0.25)',
                                transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                                '&:hover': {
                                  background: 'linear-gradient(135deg, #D4BA7A 0%, #C9A961 100%)',
                                  boxShadow: '0 8px 40px rgba(201,169,97,0.45)',
                                  transform: 'translateY(-2px)',
                                  '& .MuiButton-endIcon': { transform: 'translateX(4px)' },
                                },
                                '&::after': {
                                  content: '""',
                                  position: 'absolute',
                                  bottom: 0,
                                  left: 0,
                                  width: '100%',
                                  height: '100%',
                                  background:
                                    'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.15) 100%)',
                                },
                              }}
                            >
                              {slide.cta}
                            </Button>
                          </Link>

                          <Link href="/about" style={{ textDecoration: 'none' }}>
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1.5,
                                cursor: 'pointer',
                                '&:circle': { borderColor: '#C9A961' },
                              }}
                            >
                              <Box
                                sx={{
                                  width: 44,
                                  height: 44,
                                  borderRadius: '50%',
                                  border: '1.5px solid rgba(255,255,255,0.25)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  transition: 'all 0.4s',
                                  '&:hover': {
                                    borderColor: '#C9A961',
                                    bgcolor: alpha('#C9A961', 0.1),
                                  },
                                }}
                              >
                                <PlayIcon sx={{ fontSize: '1rem', color: '#fff', ml: 0.3 }} />
                              </Box>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: alpha('#FFFFFF', 0.65),
                                  fontWeight: 500,
                                  letterSpacing: '0.05em',
                                  fontSize: '0.8125rem',
                                  transition: 'color 0.3s',
                                  '&:hover': { color: '#C9A961' },
                                }}
                              >
                                Watch Story
                              </Typography>
                            </Box>
                          </Link>
                        </Box>
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </Box>
              </Container>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ============ LEFT SIDE: Slide counter ============ */}
      <Box
        sx={{
          position: 'absolute',
          left: { xs: 20, lg: 40 },
          bottom: { xs: 100, md: 120 },
          zIndex: 10,
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Typography
          variant="caption"
          sx={{
            color: alpha('#FFFFFF', 0.4),
            fontSize: '0.625rem',
            letterSpacing: '0.2em',
            fontFamily: '"Raleway", sans-serif',
          }}
        >
          {String(activeIndex + 1).padStart(2, '0')}
        </Typography>
        <Box
          sx={{
            width: 1,
            height: 50,
            bgcolor: 'rgba(255,255,255,0.1)',
            borderRadius: 1,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              bgcolor: '#C9A961',
              borderRadius: 1,
              transition: 'height 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
              height: `${((activeIndex + 1) / heroSlides.length) * 100}%`,
            }}
          />
        </Box>
        <Typography
          variant="caption"
          sx={{
            color: alpha('#FFFFFF', 0.4),
            fontSize: '0.625rem',
            letterSpacing: '0.2em',
            fontFamily: '"Raleway", sans-serif',
          }}
        >
          {String(heroSlides.length).padStart(2, '0')}
        </Typography>
      </Box>

      {/* ============ BOTTOM: Pagination + progress ============ */}
      <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10 }}>
        {/* Progress bar */}
        <Box sx={{ height: 2, bgcolor: 'rgba(255,255,255,0.08)' }}>
          <Box
            sx={{
              height: '100%',
              width: `${autoplayProgress}%`,
              background: 'linear-gradient(90deg, #C9A961, #D4BA7A)',
              transition: 'width 0.04s linear',
            }}
          />
        </Box>

        <Container maxWidth="xl">
          <Box
            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 3 }}
          >
            {/* Dots */}
            <Box
              className="hero-pagination"
              sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}
            >
              {heroSlides.map((_, i) => (
                <Box
                  key={i}
                  className={`hero-dot ${activeIndex === i ? 'active' : ''}`}
                  onClick={() => swiper?.slideToLoop(i)}
                />
              ))}
            </Box>

            {/* Right side info */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}>
              <Typography
                variant="caption"
                sx={{
                  color: alpha('#FFFFFF', 0.35),
                  fontSize: '0.625rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                }}
              >
                Auto-play in 6s
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ============ CUSTOM NAV ARROWS ============ */}
      <Box
        className="hero-prev"
        sx={{
          position: 'absolute',
          left: { xs: 12, md: 24 },
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 15,
          width: 52,
          height: 52,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.15)',
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          bgcolor: 'rgba(0,0,0,0.2)',
          backdropFilter: 'blur(8px)',
          transition: 'all 0.3s',
          '&:hover': { borderColor: '#C9A961', bgcolor: alpha('#C9A961', 0.1) },
          '& svg': { color: '#fff', fontSize: '1.2rem' },
        }}
      >
        <PrevIcon />
      </Box>

      <Box
        className="hero-next"
        sx={{
          position: 'absolute',
          right: { xs: 12, md: 24 },
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 15,
          width: 52,
          height: 52,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.15)',
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          bgcolor: 'rgba(0,0,0,0.2)',
          backdropFilter: 'blur(8px)',
          transition: 'all 0.3s',
          '&:hover': { borderColor: '#C9A961', bgcolor: alpha('#C9A961', 0.1) },
          '& svg': { color: '#fff', fontSize: '1.2rem' },
        }}
      >
        <NextIcon />
      </Box>

      {/* ============ DECORATIVE CORNERS ============ */}
      <Box
        sx={{
          position: 'absolute',
          top: 24,
          left: 24,
          width: 40,
          height: 40,
          borderTop: '1px solid rgba(255,255,255,0.12)',
          borderLeft: '1px solid rgba(255,255,255,0.12)',
          zIndex: 10,
          display: { xs: 'none', md: 'block' },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: 24,
          right: 24,
          width: 40,
          height: 40,
          borderTop: '1px solid rgba(255,255,255,0.12)',
          borderRight: '1px solid rgba(255,255,255,0.12)',
          zIndex: 10,
          display: { xs: 'none', md: 'block' },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: 24,
          left: 24,
          width: 40,
          height: 40,
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          borderLeft: '1px solid rgba(255,255,255,0.12)',
          zIndex: 10,
          display: { xs: 'none', md: 'block' },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: 24,
          right: 24,
          width: 40,
          height: 40,
          borderBottom: '1px solid rgba(255,255,255,0.12)',
          borderRight: '1px solid rgba(255,255,255,0.12)',
          zIndex: 10,
          display: { xs: 'none', md: 'block' },
        }}
      />

      <style jsx global>{`
        .hero-pagination .hero-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          cursor: pointer;
          transition: all 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          position: relative;
        }
        .hero-pagination .hero-dot::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1px solid transparent;
          transition: border-color 0.3s;
        }
        .hero-pagination .hero-dot.active {
          width: 32px;
          border-radius: 4px;
          background: #c9a961;
        }
        .hero-pagination .hero-dot.active::before {
          border-color: rgba(201, 169, 97, 0.3);
        }
        .hero-pagination .hero-dot:hover {
          background: rgba(255, 255, 255, 0.5);
        }
        .swiper-slide {
          will-change: opacity, transform;
        }
      `}</style>
    </Box>
  );
}

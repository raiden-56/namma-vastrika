import type { NavItem } from '@/types';

export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: 'Shop',
    href: '/products',
    megaMenu: {
      columns: [
        {
          title: 'By Fabric',
          items: [
            { label: 'Silk Sarees', href: '/categories/silk-sarees', description: 'Pure silk luxury' },
            { label: 'Cotton Sarees', href: '/categories/cotton-sarees', description: 'Breathable comfort' },
            { label: 'Organza Sarees', href: '/categories/organza-sarees', description: 'Sheer elegance' },
            { label: 'Linen Sarees', href: '/categories/linen-sarees', description: 'Natural luxury' },
            { label: 'Chiffon Sarees', href: '/categories/chiffon-sarees', description: 'Flowing grace' },
            { label: 'Georgette Sarees', href: '/categories/georgette-sarees', description: 'Light & stylish' },
          ],
        },
        {
          title: 'By Occasion',
          items: [
            { label: 'Wedding Sarees', href: '/categories/wedding-sarees', description: 'Bridal collections' },
            { label: 'Party Wear', href: '/categories/party-wear', description: 'Stunning designs' },
            { label: 'Festival Collection', href: '/categories/festival-collection', description: 'Festive specials' },
            { label: 'Office Wear', href: '/categories/office-wear', description: 'Professional elegance' },
            { label: 'Daily Wear', href: '/categories/daily-wear', description: 'Everyday comfort' },
            { label: 'Traditional', href: '/categories/traditional', description: 'Heritage designs' },
          ],
        },
        {
          title: 'By Region',
          items: [
            { label: 'Banarasi Sarees', href: '/categories/banarasi-sarees', description: 'Varanasi heritage' },
            { label: 'Kanjivaram Sarees', href: '/categories/kanjivaram-sarees', description: 'Tamil Nadu artistry' },
            { label: 'Chanderi Sarees', href: '/categories/chanderi-sarees', description: 'Madhya Pradesh finesse' },
            { label: 'Patola Sarees', href: '/categories/patola-sarees', description: 'Gujarat double ikat' },
            { label: 'Baluchari Sarees', href: '/categories/baluchari-sarees', description: 'Bengal narratives' },
            { label: 'Tussar Sarees', href: '/categories/tussar-sarees', description: 'Wild silk beauty' },
          ],
        },
      ],
      featuredTitle: 'New Season Collection',
    },
  },
  { label: 'New Arrivals', href: '/products?sort=newest' },
  {
    label: 'Collections',
    href: '/products?featured=true',
    megaMenu: {
      columns: [
        {
          title: 'Premium Collections',
          items: [
            { label: 'Bridal Luxe', href: '/collections/bridal-luxe' },
            { label: 'Heritage Weaves', href: '/collections/heritage-weaves' },
            { label: 'Contemporary', href: '/collections/contemporary' },
            { label: 'Minimalist', href: '/collections/minimalist' },
          ],
        },
        {
          title: 'Designer Collaborations',
          items: [
            { label: 'Ritu Kumar', href: '/collections/ritu-kumar' },
            { label: 'Sabyasachi', href: '/collections/sabyasachi' },
            { label: 'Manish Malhotra', href: '/collections/manish-malhotra' },
          ],
        },
      ],
    },
  },
  { label: 'Sale', href: '/products?onSale=true' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS = {
  shop: {
    title: 'Shop',
    links: [
      { label: 'All Sarees', href: '/products' },
      { label: 'Silk Sarees', href: '/categories/silk-sarees' },
      { label: 'Cotton Sarees', href: '/categories/cotton-sarees' },
      { label: 'Wedding Sarees', href: '/categories/wedding-sarees' },
      { label: 'New Arrivals', href: '/products?sort=newest' },
      { label: 'Sale', href: '/products?onSale=true' },
    ],
  },
  information: {
    title: 'Information',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Blog', href: '/blog' },
      { label: 'FAQs', href: '/faq' },
      { label: 'Size Guide', href: '/size-guide' },
    ],
  },
  policies: {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Shipping Policy', href: '/shipping-policy' },
      { label: 'Terms & Conditions', href: '/terms-conditions' },
    ],
  },
};

export const CATEGORIES = [
  { label: 'Silk Sarees', slug: 'silk-sarees' },
  { label: 'Cotton Sarees', slug: 'cotton-sarees' },
  { label: 'Wedding Sarees', slug: 'wedding-sarees' },
  { label: 'Banarasi Sarees', slug: 'banarasi-sarees' },
  { label: 'Kanjivaram Sarees', slug: 'kanjivaram-sarees' },
  { label: 'Organza Sarees', slug: 'organza-sarees' },
  { label: 'Linen Sarees', slug: 'linen-sarees' },
  { label: 'Party Wear', slug: 'party-wear' },
  { label: 'Daily Wear', slug: 'daily-wear' },
  { label: 'Festival Collection', slug: 'festival-collection' },
];

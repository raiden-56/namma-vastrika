import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    gold: Palette['primary'];
    maroon: Palette['primary'];
    charcoal: Palette['primary'];
    beige: Palette['primary'];
  }

  interface PaletteOptions {
    gold?: PaletteOptions['primary'];
    maroon?: PaletteOptions['primary'];
    charcoal?: PaletteOptions['primary'];
    beige?: PaletteOptions['primary'];
  }

  interface TypeBackground {
    dark: string;
    beige: string;
    gold: string;
  }
}

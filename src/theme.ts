import { createTheme, useTheme, type Theme } from '@mui/material/styles'

export const inter = '"Inter", "Helvetica Neue", Arial, sans-serif'
export const manrope = '"Manrope", "Inter", sans-serif'
export const mono = '"DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace'

export interface PortfolioTokens {
  bg: string
  header: string
  border: string
  brand: string
  text: string
  heading: string
  strong: string
  muted: string
  accent: string
  primary: string
  onPrimary: string
  secondaryBtn: string
  card: string
  chip: string
  skill: string
  band: string
  cover: string
  coverText: string
  coverMeta: string
  coverMuted: string
  coverMutedText: string
  cta: string
  ctaHeading: string
  ctaMuted: string
  ctaLink: string
  ctaLinkBorder: string
  shadow: string
  ring: string
}

const darkTokens: PortfolioTokens = {
  bg: '#0c1423',
  header: '#111c2e',
  border: '#32435c',
  brand: '#274870',
  text: '#ebf2ff',
  heading: '#ebf2ff',
  strong: '#f2f6fe',
  muted: '#b3c2d9',
  accent: '#a3c5ff',
  primary: '#315fae',
  onPrimary: '#f2f6fe',
  secondaryBtn: '#1c304d',
  card: '#162338',
  chip: '#1e304b',
  skill: '#1b2b43',
  band: '#101d30',
  cover: '#19385e',
  coverText: '#f2f6fe',
  coverMeta: '#bfd3f2',
  coverMuted: '#1c2a40',
  coverMutedText: '#b3c2d9',
  cta: '#1a2e4d',
  ctaHeading: '#f2f6fe',
  ctaMuted: '#bfd3f2',
  ctaLink: '#89abdf21',
  ctaLinkBorder: '#627fa9b3',
  shadow: '0px 14px 18px #04061070',
  ring: '#8fb9ff38',
}

const lightTokens: PortfolioTokens = {
  bg: '#f9fafc',
  header: '#ffffff',
  border: '#d9e1eb',
  brand: '#142641',
  text: '#17243a',
  heading: '#17243a',
  strong: '#17243a',
  muted: '#485870',
  accent: '#244d95',
  primary: '#244d95',
  onPrimary: '#f9fafc',
  secondaryBtn: '#ffffff',
  card: '#ffffff',
  chip: '#edf2f9',
  skill: '#ffffff',
  band: '#eef2f7',
  cover: '#142641',
  coverText: '#f9fafc',
  coverMeta: '#c6d5ed',
  coverMuted: '#eef2f7',
  coverMutedText: '#485870',
  cta: '#142641',
  ctaHeading: '#f9fafc',
  ctaMuted: '#c6d5ed',
  ctaLink: '#ffffff0d',
  ctaLinkBorder: '#c6d5ed59',
  shadow: '0px 14px 18px #17243a59',
  ring: '#ffffff26',
}

declare module '@mui/material/styles' {
  interface Palette {
    portfolio: PortfolioTokens
  }
  interface PaletteOptions {
    portfolio?: PortfolioTokens
  }
}

export function createPortfolioTheme(mode: 'light' | 'dark'): Theme {
  const tokens = mode === 'dark' ? darkTokens : lightTokens

  return createTheme({
    palette: {
      mode,
      primary: { main: tokens.primary, contrastText: tokens.onPrimary },
      background: { default: tokens.bg, paper: tokens.card },
      text: { primary: tokens.text, secondary: tokens.muted },
      divider: tokens.border,
      portfolio: tokens,
    },
    typography: {
      fontFamily: inter,
      button: { textTransform: 'none', fontWeight: 600 },
    },
    shape: { borderRadius: 6 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: tokens.bg,
            color: tokens.text,
            fontFamily: inter,
            transition: 'background-color 180ms ease, color 180ms ease',
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true, disableRipple: true },
      },
    },
  })
}

export function useTokens(): PortfolioTokens {
  return useTheme().palette.portfolio
}

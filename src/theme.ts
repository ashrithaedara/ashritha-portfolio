import { createTheme, useTheme, type Theme } from '@mui/material/styles'
import { darkTokens } from './theme.dark'
import { lightTokens } from './theme.light'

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
  coverGlow: string
  cta: string
  ctaHeading: string
  ctaMuted: string
  ctaLink: string
  ctaLinkBorder: string
  shadow: string
  ring: string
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
    breakpoints: {
      values: { xs: 0, sm: 600, md: 768, lg: 1200, xl: 1536 },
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

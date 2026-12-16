import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { createPortfolioTheme } from './theme'
import { darkTokens } from './theme.dark'
import { lightTokens } from './theme.light'

type Mode = 'light' | 'dark'

interface ColorModeValue {
  mode: Mode
  toggleColorMode: () => void
}

const ColorModeContext = createContext<ColorModeValue | null>(null)

const STORAGE_KEY = 'portfolio-theme'

function readMode(): Mode {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function ColorModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(readMode)
  const theme = useMemo(() => createPortfolioTheme(mode), [mode])

  useEffect(() => {
    document.documentElement.style.colorScheme = mode
    const meta = document.querySelector('meta[name="theme-color"]')
    const color = mode === 'dark' ? darkTokens.bg : lightTokens.bg
    if (meta) {
      meta.setAttribute('content', color)
    } else {
      const next = document.createElement('meta')
      next.name = 'theme-color'
      next.content = color
      document.head.appendChild(next)
    }
  }, [mode])

  const value = useMemo<ColorModeValue>(
    () => ({
      mode,
      toggleColorMode: () => {
        setMode((current) => {
          const next = current === 'dark' ? 'light' : 'dark'
          try {
            localStorage.setItem(STORAGE_KEY, next)
          } catch {
            /* preference stays in memory when storage is unavailable */
          }
          return next
        })
      },
    }),
    [mode],
  )

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}

export function useColorMode(): ColorModeValue {
  const value = useContext(ColorModeContext)
  if (!value) {
    throw new Error('useColorMode must be used within ColorModeProvider')
  }
  return value
}

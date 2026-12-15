import { Box, Button, Typography } from '@mui/material'
import { mono, useTokens } from '../theme'
import { DesignIcon } from './icons'
import { focusRing, frameSx } from './ui'

export function Footer() {
  const tokens = useTokens()

  return (
    <Box component="footer" sx={{ borderTop: '1px solid', borderColor: tokens.border }}>
      <Box
        sx={{
          ...frameSx,
          py: { xs: '8px', lg: '12px' },
          minHeight: { xs: 60, lg: 68 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Typography
          sx={{
            fontFamily: mono,
            fontSize: { xs: 12, lg: 14 },
            lineHeight: '20px',
            textTransform: 'uppercase',
            color: tokens.muted,
          }}
        >
          © 2026 Ashritha Edara
        </Typography>
        <Button
          onClick={() => {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
          }}
          sx={{
            minHeight: 44,
            px: 0,
            color: tokens.muted,
            fontFamily: mono,
            fontWeight: 400,
            fontSize: 14,
            letterSpacing: 0,
            textTransform: 'uppercase',
            gap: '8px',
            '&:hover': { bgcolor: 'transparent', color: tokens.heading },
            ...focusRing(tokens.accent),
          }}
        >
          Back to top
          <DesignIcon name="arrowUp" />
        </Button>
      </Box>
    </Box>
  )
}

import { Box, Typography, type SxProps, type Theme } from '@mui/material'
import type { ReactNode } from 'react'
import { inter, manrope, mono, useTokens } from '../theme'

export const frameSx = {
  width: 'min(1100px, calc(100% - 48px))',
  mx: 'auto',
} as const

export const splitColumns = {
  display: 'grid',
  gridTemplateColumns: {
    xs: '1fr',
    md: 'minmax(200px, 280px) minmax(0, 1fr)',
    lg: 'minmax(240px, 420px) minmax(0, 1fr)',
  },
  gap: { xs: '20px', md: '28px', lg: '48px' },
  alignItems: 'start',
} as const

export function Frame({ children, sx }: { children: ReactNode; sx?: SxProps<Theme> }) {
  return <Box sx={[frameSx, ...(Array.isArray(sx) ? sx : [sx])]}>{children}</Box>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  const tokens = useTokens()
  return (
    <Typography
      sx={{
        fontFamily: mono,
        fontWeight: 500,
        fontSize: 14,
        lineHeight: '20px',
        letterSpacing: '0.7px',
        textTransform: 'uppercase',
        color: tokens.accent,
      }}
    >
      {children}
    </Typography>
  )
}

export function SectionTitle({
  id,
  children,
  compact,
}: {
  id?: string
  children: ReactNode
  compact?: boolean
}) {
  const tokens = useTokens()
  return (
    <Typography
      id={id}
      component="h2"
      sx={{
        mt: compact ? '8px' : '12px',
        fontFamily: manrope,
        fontWeight: 600,
        color: tokens.heading,
        letterSpacing: compact ? '-1px' : '-1.1px',
        fontSize: { xs: 32, md: compact ? 36 : 40, lg: compact ? 40 : 44 },
        lineHeight: { xs: '37px', md: compact ? '42px' : '46px', lg: compact ? '45px' : '49px' },
        maxWidth: compact ? { xs: 'none', md: 240, lg: 280 } : undefined,
      }}
    >
      {children}
    </Typography>
  )
}

export function Tag({
  children,
  tone = 'chip',
}: {
  children: ReactNode
  tone?: 'chip' | 'skill'
}) {
  const tokens = useTokens()
  const skill = tone === 'skill'
  return (
    <Box
      component="li"
      sx={{
        listStyle: 'none',
        m: 0,
        borderRadius: '6px',
        border: '1px solid',
        borderColor: tokens.border,
        bgcolor: skill ? tokens.skill : tokens.chip,
        color: tokens.heading,
        fontFamily: inter,
        fontWeight: skill ? 500 : 400,
        fontSize: 14,
        lineHeight: '20px',
        px: skill ? '16px' : '12px',
        py: skill ? '8px' : '4px',
      }}
    >
      {children}
    </Box>
  )
}

export function TagList({
  items,
  tone = 'chip',
}: {
  items: readonly string[]
  tone?: 'chip' | 'skill'
}) {
  return (
    <Box
      component="ul"
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: tone === 'skill' ? '12px' : '8px',
        m: 0,
        p: 0,
      }}
    >
      {items.map((item) => (
        <Tag key={item} tone={tone}>
          {item}
        </Tag>
      ))}
    </Box>
  )
}

export const focusRing = (color: string) => ({
  '&:focus-visible': {
    outline: `2px solid ${color}`,
    outlineOffset: 3,
  },
})

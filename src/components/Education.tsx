import { Box, Typography } from '@mui/material'
import { education } from '../content'
import { manrope, mono, useTokens } from '../theme'
import { Eyebrow, Frame, SectionTitle } from './ui'

export function Education() {
  const tokens = useTokens()

  return (
    <Box component="section" aria-labelledby="education-title" sx={{ py: { xs: '44px', lg: '72px' } }}>
      <Frame
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(240px, 420px) minmax(0, 1fr)' },
          gap: { xs: '20px', lg: '48px' },
          alignItems: 'start',
        }}
      >
        <Box>
          <Eyebrow>Academic Background</Eyebrow>
          <SectionTitle id="education-title">Education</SectionTitle>
        </Box>
        <Box
          sx={{
            bgcolor: tokens.card,
            border: '1px solid',
            borderColor: tokens.border,
            borderRadius: '12px',
            p: { xs: '22px', lg: '28px' },
          }}
        >
          <Typography
            sx={{
              fontFamily: mono,
              fontSize: 14,
              lineHeight: '20px',
              letterSpacing: '0.35px',
              color: tokens.accent,
            }}
          >
            {education.years}
          </Typography>
          <Typography
            component="h3"
            sx={{
              mt: '8px',
              fontFamily: manrope,
              fontWeight: 600,
              color: tokens.heading,
              fontSize: { xs: 21, lg: 24 },
              lineHeight: { xs: '28px', lg: '30px' },
            }}
          >
            {education.degree}
          </Typography>
          <Typography sx={{ mt: '8px', color: tokens.muted, fontSize: { xs: 15, lg: 16 }, lineHeight: '24px' }}>
            {education.school}
          </Typography>
        </Box>
      </Frame>
    </Box>
  )
}

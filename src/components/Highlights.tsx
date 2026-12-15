import { Box, Typography } from '@mui/material'
import { achievements } from '../content'
import { mono, useTokens } from '../theme'
import { Eyebrow, Frame, SectionTitle } from './ui'

export function Highlights() {
  const tokens = useTokens()

  return (
    <Box
      component="section"
      aria-labelledby="highlights-title"
      sx={{
        bgcolor: tokens.band,
        borderTop: '1px solid',
        borderBottom: '1px solid',
        borderColor: tokens.border,
        py: { xs: '44px', lg: '72px' },
      }}
    >
      <Frame
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(240px, 420px) minmax(0, 1fr)' },
          gap: { xs: '20px', lg: '48px' },
          alignItems: 'start',
        }}
      >
        <Box>
          <Eyebrow>Highlights</Eyebrow>
          <SectionTitle id="highlights-title">Key achievements</SectionTitle>
        </Box>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {achievements.map((item, index) => (
            <Box
              key={item.index}
              component="li"
              sx={{
                display: 'flex',
                gap: { xs: '13px', lg: '16px' },
                py: '14px',
                borderBottom: index === achievements.length - 1 ? 'none' : '1px solid',
                borderColor: tokens.border,
                '&:first-of-type': { pt: 0 },
                '&:last-of-type': { pb: 0 },
              }}
            >
              <Typography
                sx={{
                  fontFamily: mono,
                  fontSize: 14,
                  lineHeight: '20px',
                  color: tokens.accent,
                  flexShrink: 0,
                }}
              >
                {item.index}
              </Typography>
              <Typography sx={{ color: tokens.muted, fontSize: 16, lineHeight: { xs: '24px', lg: '26px' } }}>
                {'emphasis' in item ? (
                  <>
                    {item.before}
                    <Box component="strong" sx={{ fontWeight: 600, color: tokens.heading }}>
                      {item.emphasis}
                    </Box>
                    {item.after}
                  </>
                ) : (
                  item.text
                )}
              </Typography>
            </Box>
          ))}
        </Box>
      </Frame>
    </Box>
  )
}

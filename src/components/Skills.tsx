import { Box, Typography } from '@mui/material'
import { skillGroups } from '../content'
import { useTokens } from '../theme'
import { Frame, SectionTitle, splitColumns, TagList } from './ui'

export function Skills() {
  const tokens = useTokens()

  return (
    <Box
      component="section"
      id="skills"
      aria-labelledby="skills-title"
      sx={{
        scrollMarginTop: { xs: '120px', md: '92px' },
        bgcolor: tokens.band,
        borderTop: '1px solid',
        borderBottom: '1px solid',
        borderColor: tokens.border,
      }}
    >
      <Frame sx={{ py: { xs: '44px', md: '56px', lg: '72px' } }}>
        <Box sx={splitColumns}>
          <Box>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 14,
                lineHeight: '20px',
                letterSpacing: '0.7px',
                textTransform: 'uppercase',
                color: tokens.accent,
              }}
            >
              03 / What I do
            </Typography>
            <SectionTitle id="skills-title" compact>
              From idea to interface.
            </SectionTitle>
            <Typography sx={{ mt: '16px', maxWidth: 320, color: tokens.muted, fontSize: { xs: 15, md: 15, lg: 16 }, lineHeight: { xs: '23px', md: '24px', lg: '26px' } }}>
              A practical toolkit for building clean, usable digital experiences.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: '15px', md: '16px' } }}>
            {skillGroups.map((group) => (
              <Box
                key={group.label}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '88px minmax(0, 1fr)', lg: '100px minmax(0, 1fr)' },
                  gap: { xs: '7px', md: '12px' },
                  alignItems: 'start',
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    pt: { md: '8px' },
                    fontWeight: 600,
                    fontSize: 14,
                    lineHeight: '20px',
                    letterSpacing: '0.35px',
                    textTransform: 'uppercase',
                    color: tokens.muted,
                  }}
                >
                  {group.label}
                </Typography>
                <TagList items={group.items} tone="skill" />
              </Box>
            ))}
          </Box>
        </Box>
      </Frame>
    </Box>
  )
}

import { Box, Typography } from '@mui/material'
import { experience, skillGroups } from '../content'
import { manrope, mono, useTokens } from '../theme'
import { Eyebrow, Frame, SectionTitle, TagList } from './ui'

export function Skills() {
  const tokens = useTokens()

  return (
    <Box
      component="section"
      id="skills"
      aria-labelledby="skills-title"
      sx={{
        scrollMarginTop: { xs: '120px', lg: '92px' },
        bgcolor: tokens.band,
        borderTop: '1px solid',
        borderBottom: '1px solid',
        borderColor: tokens.border,
      }}
    >
      <Frame sx={{ py: { xs: '44px', lg: '72px' } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: 'minmax(240px, 400px) minmax(0, 1fr)' },
            gap: { xs: '24px', lg: '24px' },
            alignItems: 'start',
          }}
        >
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
              02 / What I do
            </Typography>
            <SectionTitle id="skills-title" compact>
              From idea to interface.
            </SectionTitle>
            <Typography sx={{ mt: '16px', maxWidth: 320, color: tokens.muted, fontSize: { xs: 15, lg: 16 }, lineHeight: { xs: '23px', lg: '26px' } }}>
              A practical toolkit for building clean, usable digital experiences.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: '15px', lg: '16px' } }}>
            {skillGroups.map((group) => (
              <Box
                key={group.label}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', lg: '100px minmax(0, 1fr)' },
                  gap: { xs: '7px', lg: '12px' },
                  alignItems: 'start',
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    pt: { lg: '8px' },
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

      <Box id="experience" sx={{ borderTop: '1px solid', borderColor: tokens.border, scrollMarginTop: { xs: '120px', lg: '92px' } }}>
        <Frame sx={{ pt: { xs: '36px', lg: '40px' }, pb: { xs: '44px', lg: '84px' } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: 'minmax(240px, 420px) minmax(0, 1fr)' },
              gap: { xs: '20px', lg: '48px' },
            }}
          >
            <Box>
              <Eyebrow>Work Experience</Eyebrow>
              <SectionTitle>Professional experience</SectionTitle>
            </Box>
            <Box>
              <Typography
                sx={{
                  fontFamily: mono,
                  fontSize: 14,
                  lineHeight: '20px',
                  letterSpacing: '0.35px',
                  color: tokens.accent,
                }}
              >
                {experience.company}
              </Typography>
              <Typography
                component="h3"
                sx={{
                  mt: '8px',
                  fontFamily: manrope,
                  fontWeight: 600,
                  color: tokens.heading,
                  fontSize: { xs: 26, lg: 30 },
                  lineHeight: { xs: '32px', lg: '36px' },
                  letterSpacing: '-0.75px',
                }}
              >
                {experience.role}
              </Typography>
              <Typography sx={{ mt: '8px', color: tokens.heading, fontSize: { xs: 15, lg: 16 }, lineHeight: '24px' }}>
                {experience.focus}
              </Typography>
              <Typography sx={{ mt: '16px', maxWidth: 576, color: tokens.muted, fontSize: 14, lineHeight: '22.75px' }}>
                {experience.summary}
              </Typography>
              <Box sx={{ mt: '16px' }}>
                <TagList items={experience.tags} />
              </Box>
            </Box>
          </Box>
        </Frame>
      </Box>
    </Box>
  )
}

import { Box, Typography } from '@mui/material'
import { experience } from '../content'
import { manrope, mono, useTokens } from '../theme'
import { Eyebrow, Frame, SectionTitle, splitColumns, TagList } from './ui'

export function Experience() {
  const tokens = useTokens()

  return (
    <Box
      component="section"
      id="experience"
      aria-labelledby="experience-title"
      sx={{ scrollMarginTop: { xs: '120px', md: '92px' }, py: { xs: '44px', md: '56px', lg: '72px' } }}
    >
      <Frame sx={splitColumns}>
        <Box>
          <Eyebrow>02 / Work Experience</Eyebrow>
          <SectionTitle id="experience-title">Professional experience</SectionTitle>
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
              fontSize: { xs: 26, md: 26, lg: 30 },
              lineHeight: { xs: '32px', md: '32px', lg: '36px' },
              letterSpacing: '-0.75px',
            }}
          >
            {experience.role}
          </Typography>
          <Typography sx={{ mt: '8px', color: tokens.heading, fontSize: { xs: 15, md: 15, lg: 16 }, lineHeight: '24px' }}>
            {experience.focus}
          </Typography>
          <Typography sx={{ mt: '16px', maxWidth: 576, color: tokens.muted, fontSize: 14, lineHeight: '22.75px' }}>
            {experience.summary}
          </Typography>
          <Box component="ul" sx={{ m: 0, mt: '16px', p: 0, maxWidth: 576, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {experience.responsibilities.map((item) => (
              <Box key={item} component="li" sx={{ display: 'flex', gap: '12px' }}>
                <Box aria-hidden sx={{ width: 8, height: 8, mt: '7px', borderRadius: '999px', bgcolor: tokens.accent, flexShrink: 0 }} />
                <Typography sx={{ color: tokens.text, fontSize: 15, lineHeight: '22px' }}>{item}</Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: '16px' }}>
            <TagList items={experience.tags} />
          </Box>
        </Box>
      </Frame>
    </Box>
  )
}

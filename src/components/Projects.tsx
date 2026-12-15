import { Box, Typography } from '@mui/material'
import { projects } from '../content'
import { manrope, mono, useTokens } from '../theme'
import { DesignIcon } from './icons'
import { Eyebrow, Frame, SectionTitle, TagList } from './ui'

export function Projects() {
  const tokens = useTokens()

  return (
    <Box
      component="section"
      id="projects"
      aria-labelledby="projects-title"
      sx={{ scrollMarginTop: { xs: '120px', lg: '92px' }, pt: { xs: '42px', lg: '64px' }, pb: { xs: '42px', lg: '96px' } }}
    >
      <Frame>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            justifyContent: 'space-between',
            alignItems: { lg: 'flex-end' },
            gap: { xs: '10px', lg: 4 },
          }}
        >
          <Box>
            <Eyebrow>Selected Work</Eyebrow>
            <SectionTitle id="projects-title">Projects worth exploring.</SectionTitle>
          </Box>
          <Typography sx={{ maxWidth: 256, color: tokens.muted, fontSize: { xs: 15, lg: 14 }, lineHeight: '23px' }}>
            A closer look at the interfaces I’ve built and the applications I’ve helped maintain.
          </Typography>
        </Box>

        <Box
          sx={{
            mt: { xs: '24px', lg: '28px' },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: { xs: '16px', lg: '24px' },
          }}
        >
          {projects.map((project) => (
            <Box
              key={project.index}
              sx={{
                bgcolor: tokens.card,
                border: '1px solid',
                borderColor: tokens.border,
                borderRadius: '12px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  overflow: 'hidden',
                  minHeight: { xs: 176, lg: 220 },
                  p: { xs: '20px', lg: '28px' },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                  bgcolor: project.featured ? tokens.cover : tokens.coverMuted,
                  borderBottom: '1px solid',
                  borderColor: tokens.border,
                  color: project.featured ? tokens.coverText : tokens.coverMutedText,
                }}
              >
                {project.featured ? (
                  <Box
                    aria-hidden
                    sx={{
                      position: 'absolute',
                      width: 224,
                      height: 224,
                      right: { xs: -70, lg: -36 },
                      top: { xs: -36, lg: -24 },
                      borderRadius: '16px',
                      border: '1px solid',
                      borderColor: tokens.ring,
                      transform: 'rotate(12deg)',
                      boxShadow: '0 0 0 18px #ffffff0d, 0 0 0 38px #ffffff08',
                      pointerEvents: 'none',
                    }}
                  />
                ) : null}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                  <Typography
                    sx={{
                      fontFamily: mono,
                      fontSize: 12,
                      lineHeight: '16px',
                      letterSpacing: '0.6px',
                      textTransform: 'uppercase',
                      color: project.featured ? tokens.coverMeta : tokens.coverMutedText,
                    }}
                  >
                    {project.kicker}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: mono,
                      fontSize: 12,
                      lineHeight: '16px',
                      letterSpacing: '0.6px',
                      textTransform: 'uppercase',
                      color: project.featured ? tokens.coverMeta : tokens.coverMutedText,
                    }}
                  >
                    {project.status}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    position: 'relative',
                    fontFamily: manrope,
                    fontWeight: 600,
                    fontSize: { xs: 59, lg: 76.8 },
                    lineHeight: { xs: '62px', lg: '77px' },
                    letterSpacing: '-4.99px',
                    color: 'inherit',
                  }}
                >
                  {project.index}
                </Typography>
                <Typography
                  sx={{
                    position: 'relative',
                    fontSize: { xs: 13, lg: 14 },
                    lineHeight: { xs: '19px', lg: '20px' },
                    color: 'inherit',
                  }}
                >
                  {project.cover}
                </Typography>
              </Box>

              <Box sx={{ p: { xs: '20px', lg: '28px' }, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, minHeight: 44 }}>
                  <Typography
                    component="h3"
                    sx={{
                      fontFamily: manrope,
                      fontWeight: 600,
                      color: tokens.heading,
                      fontSize: { xs: 21, lg: 24 },
                      lineHeight: { xs: '28px', lg: '30px' },
                      letterSpacing: '-0.6px',
                    }}
                  >
                    {project.title}
                  </Typography>
                  {project.featured ? <DesignIcon name="arrowCard" /> : null}
                </Box>
                <Typography sx={{ color: tokens.muted, fontSize: 14, lineHeight: '22.75px', maxWidth: 520 }}>
                  {project.summary}
                </Typography>
                <TagList items={project.tags} />
              </Box>
            </Box>
          ))}
        </Box>
      </Frame>
    </Box>
  )
}

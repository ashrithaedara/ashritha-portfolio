import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import { projects } from '../content'
import { manrope, mono, useTokens } from '../theme'
import { CaseStudy } from './CaseStudy'
import { DesignIcon } from './icons'
import { Eyebrow, focusRing, Frame, SectionTitle, TagList } from './ui'

export function Projects() {
  const tokens = useTokens()
  const [openStudy, setOpenStudy] = useState(false)
  const featured = projects.find((project) => 'caseStudy' in project) ?? null

  return (
    <Box
      component="section"
      id="projects"
      aria-labelledby="projects-title"
      sx={{ scrollMarginTop: { xs: '120px', md: '92px' }, pt: { xs: '42px', md: '48px', lg: '64px' }, pb: { xs: '42px', md: '64px', lg: '96px' } }}
    >
      <Frame>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { md: 'flex-end' },
            gap: { xs: '10px', md: 3, lg: 4 },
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
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: '16px', md: '16px', lg: '24px' },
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
                  minHeight: { xs: 176, md: 188, lg: 220 },
                  p: { xs: '20px', md: '20px', lg: '28px' },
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
                      right: { xs: -70, md: -48, lg: -36 },
                      top: { xs: -36, md: -28, lg: -24 },
                      borderRadius: '16px',
                      border: '1px solid',
                      borderColor: tokens.ring,
                      transform: 'rotate(12deg)',
                      boxShadow: tokens.coverGlow,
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
                    fontSize: { xs: 59, md: 64, lg: 76.8 },
                    lineHeight: { xs: '62px', md: '66px', lg: '77px' },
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

              <Box sx={{ p: { xs: '20px', md: '20px', lg: '28px' }, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, minHeight: 44 }}>
                  <Typography
                    component="h3"
                    sx={{
                      fontFamily: manrope,
                      fontWeight: 600,
                      color: tokens.heading,
                      fontSize: { xs: 21, md: 20, lg: 24 },
                      lineHeight: { xs: '28px', md: '26px', lg: '30px' },
                      letterSpacing: '-0.6px',
                    }}
                  >
                    {project.title}
                  </Typography>
                  {project.featured ? (
                    <Box
                      component="button"
                      type="button"
                      aria-label={`Open case study: ${project.title}`}
                      onClick={() => setOpenStudy(true)}
                      sx={{
                        display: 'grid',
                        placeItems: 'center',
                        width: 44,
                        height: 44,
                        p: 0,
                        flexShrink: 0,
                        border: 0,
                        borderRadius: '6px',
                        bgcolor: 'transparent',
                        cursor: 'pointer',
                        ...focusRing(tokens.accent),
                      }}
                    >
                      <DesignIcon name="arrowCard" />
                    </Box>
                  ) : null}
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
      <CaseStudy
        project={featured}
        open={openStudy}
        onClose={() => setOpenStudy(false)}
        onOpen={() => setOpenStudy(true)}
      />
    </Box>
  )
}

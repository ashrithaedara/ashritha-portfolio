import { Box, Dialog, SwipeableDrawer, Typography, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import type { ReactNode } from 'react'
import type { projects } from '../content'
import { manrope, mono, useTokens } from '../theme'
import { focusRing, TagList } from './ui'

type Project = (typeof projects)[number]
type Study = Extract<Project, { caseStudy: object }>['caseStudy']

export function CaseStudy({
  project,
  open,
  onClose,
  onOpen,
}: {
  project: Project | null
  open: boolean
  onClose: () => void
  onOpen: () => void
}) {
  const tokens = useTokens()
  const theme = useTheme()
  const mobile = useMediaQuery(theme.breakpoints.down('md'))
  const study = project && 'caseStudy' in project ? project.caseStudy : null
  if (!project || !study) return null

  const body = <CaseStudyBody project={project} study={study} onClose={onClose} />

  if (mobile) {
    return (
      <SwipeableDrawer
        anchor="bottom"
        open={open}
        onClose={onClose}
        onOpen={onOpen}
        disableSwipeToOpen
        disableDiscovery
        ModalProps={{ keepMounted: true }}
        slotProps={{
          paper: {
            sx: {
              bgcolor: tokens.card,
              color: tokens.text,
              backgroundImage: 'none',
              borderTopLeftRadius: '16px',
              borderTopRightRadius: '16px',
              border: '1px solid',
              borderColor: tokens.border,
              maxHeight: '88vh',
            },
          },
        }}
      >
        <Box
          aria-hidden
          sx={{
            width: 40,
            height: 4,
            borderRadius: '999px',
            bgcolor: tokens.border,
            mx: 'auto',
            mt: '12px',
            flexShrink: 0,
          }}
        />
        {body}
      </SwipeableDrawer>
    )
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="case-study-title"
      slotProps={{
        paper: {
          sx: {
            bgcolor: tokens.card,
            color: tokens.text,
            backgroundImage: 'none',
            borderRadius: '12px',
            border: '1px solid',
            borderColor: tokens.border,
            boxShadow: tokens.shadow,
            m: 2,
          },
        },
      }}
    >
      {body}
    </Dialog>
  )
}

function CaseStudyBody({
  project,
  study,
  onClose,
}: {
  project: Project
  study: Study
  onClose: () => void
}) {
  const tokens = useTokens()

  return (
    <Box sx={{ px: { xs: '20px', md: '28px' }, pt: { xs: '12px', md: '24px' }, pb: { xs: '28px', md: '28px' }, overflow: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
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
          Case study
        </Typography>
        <Box
          component="button"
          type="button"
          onClick={onClose}
          sx={{
            minHeight: 44,
            px: '12px',
            borderRadius: '6px',
            border: '1px solid',
            borderColor: tokens.border,
            bgcolor: 'transparent',
            color: tokens.heading,
            fontWeight: 600,
            fontSize: 14,
            cursor: 'pointer',
            ...focusRing(tokens.accent),
          }}
        >
          Close
        </Box>
      </Box>

      <Typography
        id="case-study-title"
        component="h2"
        sx={{
          mt: '12px',
          fontFamily: manrope,
          fontWeight: 600,
          color: tokens.heading,
          fontSize: { xs: 28, md: 32 },
          lineHeight: { xs: '34px', md: '38px' },
          letterSpacing: '-0.8px',
        }}
      >
        {project.title}
      </Typography>
      <Typography sx={{ mt: '8px', color: tokens.muted, fontSize: 14, lineHeight: '22px' }}>{project.cover}</Typography>

      <Section label="Overview">
        <Typography sx={{ color: tokens.text, fontSize: 16, lineHeight: '26px' }}>{study.overview}</Typography>
      </Section>

      <Section label="Role">
        <Typography sx={{ color: tokens.heading, fontWeight: 600, fontSize: 16, lineHeight: '24px' }}>{study.role}</Typography>
        <Typography sx={{ mt: '4px', color: tokens.muted, fontSize: 14, lineHeight: '22px' }}>{study.company}</Typography>
        <Typography sx={{ mt: '4px', color: tokens.accent, fontSize: 14, lineHeight: '22px' }}>{study.focus}</Typography>
      </Section>

      <Section label="Outcomes">
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {study.outcomes.map((item) => (
            <Box key={item} component="li" sx={{ display: 'flex', gap: '12px' }}>
              <Box aria-hidden sx={{ width: 8, height: 8, mt: '8px', borderRadius: '999px', bgcolor: tokens.accent, flexShrink: 0 }} />
              <Typography sx={{ color: tokens.text, fontSize: 15, lineHeight: '24px' }}>{item}</Typography>
            </Box>
          ))}
        </Box>
      </Section>

      <Section label="What I worked on">
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {study.contributions.map((item) => (
            <Box key={item} component="li" sx={{ display: 'flex', gap: '12px' }}>
              <Box aria-hidden sx={{ width: 8, height: 8, mt: '8px', borderRadius: '999px', bgcolor: tokens.accent, flexShrink: 0 }} />
              <Typography sx={{ color: tokens.text, fontSize: 15, lineHeight: '24px' }}>{item}</Typography>
            </Box>
          ))}
        </Box>
      </Section>

      <Box sx={{ mt: '20px' }}>
        <TagList items={project.tags} />
      </Box>
    </Box>
  )
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  const tokens = useTokens()
  return (
    <Box sx={{ mt: '20px' }}>
      <Typography
        component="h3"
        sx={{
          mb: '8px',
          fontFamily: mono,
          fontSize: 12,
          lineHeight: '16px',
          letterSpacing: '0.6px',
          textTransform: 'uppercase',
          color: tokens.muted,
        }}
      >
        {label}
      </Typography>
      {children}
    </Box>
  )
}

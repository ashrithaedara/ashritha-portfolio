import { Box, Typography } from '@mui/material'
import { profile } from '../content'
import { manrope, mono, useTokens } from '../theme'
import { DesignIcon } from './icons'
import { focusRing, Frame } from './ui'

export function Contact() {
  const tokens = useTokens()

  return (
    <Box
      component="section"
      id="contact"
      aria-labelledby="contact-title"
      sx={{ scrollMarginTop: { xs: '120px', md: '92px' }, py: { xs: '44px', md: '64px', lg: '96px' } }}
    >
      <Frame>
        <Box
          sx={{
            bgcolor: tokens.cta,
            borderRadius: '12px',
            p: { xs: '22px', md: '28px', lg: '48px 56px' },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.2fr) minmax(220px, 280px)', lg: 'minmax(0, 1.7fr) minmax(280px, 340px)' },
            gap: { xs: '20px', md: '24px', lg: '32px' },
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: mono,
                fontWeight: 500,
                fontSize: 14,
                lineHeight: '20px',
                letterSpacing: '0.7px',
                textTransform: 'uppercase',
                color: tokens.ctaMuted,
              }}
            >
              Get in touch
            </Typography>
            <Typography
              id="contact-title"
              component="h2"
              sx={{
                mt: '8px',
                maxWidth: 470,
                fontFamily: manrope,
                fontWeight: 600,
                color: tokens.ctaHeading,
                fontSize: { xs: 33, md: 36, lg: 48 },
                lineHeight: { xs: '38px', md: '42px', lg: '52px' },
                letterSpacing: '-1.2px',
              }}
            >
              Let’s build something great together.
            </Typography>
            <Typography sx={{ mt: '16px', color: tokens.ctaMuted, fontSize: { xs: 15, md: 15, lg: 16 }, lineHeight: { xs: '23px', md: '23px', lg: '24px' } }}>
              For opportunities or questions about my work, send me a message.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <ContactLink kicker="Email" label={profile.email} href={`mailto:${profile.email}`} />
            <ContactLink kicker="LinkedIn" label={profile.linkedinLabel} href={profile.linkedinUrl} external />
            <ContactLink kicker="GitHub" label={profile.githubLabel} href={profile.githubUrl} external />
          </Box>
        </Box>
      </Frame>
    </Box>
  )
}

function ContactLink({
  kicker,
  label,
  href,
  external = false,
}: {
  kicker: string
  label: string
  href: string
  external?: boolean
}) {
  const tokens = useTokens()
  return (
    <Box
      component="a"
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        minHeight: 56,
        px: '14px',
        py: '10px',
        borderRadius: '6px',
        textDecoration: 'none',
        bgcolor: tokens.ctaLink,
        border: '1px solid',
        borderColor: tokens.ctaLinkBorder,
        '&:hover': { borderColor: tokens.ctaHeading },
        ...focusRing(tokens.ctaHeading),
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontFamily: mono,
            fontSize: 14,
            lineHeight: '20px',
            letterSpacing: '0.35px',
            textTransform: 'uppercase',
            color: tokens.ctaMuted,
          }}
        >
          {kicker}
        </Typography>
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 14,
            lineHeight: '20px',
            color: tokens.ctaHeading,
            overflowWrap: 'anywhere',
          }}
        >
          {label}
        </Typography>
      </Box>
      <DesignIcon name="arrowContact" />
    </Box>
  )
}

import { Box, Button, Typography } from '@mui/material'
import { profile } from '../content'
import { manrope, mono, useTokens } from '../theme'
import { DesignIcon } from './icons'
import { focusRing, Frame } from './ui'

export function Hero() {
  const tokens = useTokens()

  return (
    <Box
      component="section"
      id="about"
      aria-labelledby="about-title"
      sx={{ scrollMarginTop: { xs: '120px', lg: '92px' }, py: { xs: '42px', lg: '112px' } }}
    >
      <Frame
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.6fr) minmax(320px, 400px)' },
          gap: { xs: '26px', lg: '64px' },
          alignItems: 'center',
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Box sx={{ width: 28, height: '1px', bgcolor: tokens.accent }} />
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
              {profile.role}
            </Typography>
          </Box>

          <Typography
            id="about-title"
            component="h1"
            sx={{
              mt: { xs: '13px', lg: '20px' },
              fontFamily: manrope,
              fontWeight: 800,
              color: tokens.heading,
              fontSize: { xs: 43, lg: 69 },
              lineHeight: { xs: '49px', lg: '71px' },
              letterSpacing: { xs: '-2.4px', lg: '-3.8px' },
            }}
          >
            {profile.name}
          </Typography>

          <Typography
            sx={{
              mt: { xs: '13px', lg: '20px' },
              fontWeight: 500,
              color: tokens.accent,
              fontSize: { xs: 15, lg: 16 },
              lineHeight: { xs: '23px', lg: '26px' },
            }}
          >
            {profile.headline}
          </Typography>

          <Typography
            sx={{
              mt: { xs: '13px', lg: '16px' },
              maxWidth: 630,
              color: tokens.muted,
              fontSize: { xs: 16, lg: 18 },
              lineHeight: { xs: '25px', lg: '29.25px' },
            }}
          >
            {profile.summary}
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '12px', mt: { xs: '18px', lg: '24px' } }}>
            <Button
              href="#projects"
              sx={{
                minHeight: 48,
                px: '20px',
                borderRadius: '6px',
                bgcolor: tokens.primary,
                color: tokens.onPrimary,
                fontWeight: 600,
                fontSize: 14,
                gap: '12px',
                '&:hover': { bgcolor: tokens.primary, filter: 'brightness(1.08)' },
                ...focusRing(tokens.accent),
              }}
            >
              View my work
              <DesignIcon name="arrowPrimary" />
            </Button>
            <Button
              href="#contact"
              sx={{
                minHeight: 48,
                px: '20px',
                borderRadius: '6px',
                bgcolor: tokens.secondaryBtn,
                color: tokens.heading,
                border: '1px solid',
                borderColor: tokens.border,
                fontWeight: 600,
                fontSize: 14,
                gap: '12px',
                '&:hover': { bgcolor: tokens.secondaryBtn, borderColor: tokens.accent },
                ...focusRing(tokens.accent),
              }}
            >
              Get in touch
              <DesignIcon name="arrowSecondary" />
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            bgcolor: tokens.card,
            border: '1px solid',
            borderTopWidth: 3,
            borderColor: tokens.border,
            borderRadius: '12px',
            boxShadow: tokens.shadow,
            p: { xs: '22px', lg: '32px' },
          }}
        >
          <Typography
            sx={{
              fontFamily: mono,
              fontWeight: 500,
              fontSize: 14,
              lineHeight: '20px',
              letterSpacing: '0.7px',
              textTransform: 'uppercase',
              color: tokens.muted,
            }}
          >
            Developer profile
          </Typography>
          <Typography sx={{ mt: { xs: '16px', lg: '36px' }, fontWeight: 600, fontSize: 14, color: tokens.accent }}>
            {profile.specialtyLabel}
          </Typography>
          <Typography
            component="h2"
            sx={{
              mt: '4px',
              fontFamily: manrope,
              fontWeight: 600,
              color: tokens.heading,
              fontSize: { xs: 27, lg: 28 },
              lineHeight: { xs: '33px', lg: '42px' },
              letterSpacing: '-0.7px',
            }}
          >
            {profile.role}
          </Typography>
          <Box
            component="ul"
            sx={{
              m: 0,
              mt: '12px',
              pl: '12px',
              borderLeft: '1px solid',
              borderColor: tokens.border,
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            {profile.specialties.map((item) => (
              <Typography key={item} component="li" sx={{ color: tokens.muted, fontSize: 14, lineHeight: '22.75px' }}>
                {item}
              </Typography>
            ))}
          </Box>
          <Box
            sx={{
              mt: { xs: '16px', lg: '36px' },
              pt: '20px',
              borderTop: '1px solid',
              borderColor: tokens.border,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
            }}
          >
            {profile.stats.map((stat) => (
              <Box key={stat.label}>
                <Typography
                  sx={{ fontFamily: manrope, fontWeight: 700, fontSize: 20, lineHeight: '28px', color: tokens.heading }}
                >
                  {stat.value}
                </Typography>
                <Typography sx={{ mt: '4px', color: tokens.muted, fontSize: 14, lineHeight: '20px' }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Frame>
    </Box>
  )
}

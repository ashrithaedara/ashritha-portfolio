import { Box, Button, Typography } from '@mui/material'
import portrait from '../assets/portrait.png'
import { navItems, profile } from '../content'
import { useColorMode } from '../color-mode'
import { useTokens } from '../theme'
import { DesignIcon } from './icons'
import { focusRing, frameSx } from './ui'

export function Header({ active }: { active: string }) {
  const tokens = useTokens()
  const { mode, toggleColorMode } = useColorMode()
  const switchingTo = mode === 'dark' ? 'light' : 'dark'

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 20,
        bgcolor: tokens.header,
        borderBottom: '1px solid',
        borderColor: tokens.border,
      }}
    >
      <Box
        sx={{
          ...frameSx,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { md: 'center' },
          gap: { xs: 0, md: 1.5, lg: 3 },
          minHeight: { md: 64, lg: 76 },
          py: { xs: 1, lg: 1 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
            minHeight: 44,
            flexShrink: 0,
          }}
        >
          <Box
            component="a"
            href="#about"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minHeight: 44,
              color: tokens.heading,
              textDecoration: 'none',
              ...focusRing(tokens.accent),
            }}
          >
            <Box
              component="img"
              src={portrait}
              alt=""
              draggable={false}
              sx={{
                width: 36,
                height: 36,
                minWidth: 36,
                minHeight: 36,
                flexShrink: 0,
                borderRadius: '6px',
                objectFit: 'cover',
                display: 'block',
                userSelect: 'none',
                WebkitUserDrag: 'none',
                pointerEvents: 'none',
              }}
            />
            <Typography sx={{ fontWeight: 600, fontSize: 14, lineHeight: '20px', color: 'inherit' }}>
              {profile.name}
            </Typography>
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1 }}>
            <ThemeToggle label={switchingTo} onClick={toggleColorMode} compact />
            <ConnectLink />
          </Box>
        </Box>

        <Box
          component="nav"
          aria-label="Main navigation"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: { xs: 'space-between', md: 'center' },
            gap: { md: 0.5, lg: 1 },
            flex: { md: 1 },
          }}
        >
          {navItems.map((item) => {
            const current = active === item.href.slice(1)
            return (
              <Box
                key={item.href}
                component="a"
                href={item.href}
                aria-current={current ? 'true' : undefined}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 44,
                  minWidth: 44,
                  px: 1,
                  borderRadius: '6px',
                  color: current ? tokens.heading : tokens.muted,
                  textDecoration: 'none',
                  fontSize: 14,
                  lineHeight: '20px',
                  '&:hover': { color: tokens.heading },
                  ...focusRing(tokens.accent),
                }}
              >
                {item.label}
              </Box>
            )
          })}
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1, flexShrink: 0 }}>
          <ThemeToggle label={switchingTo} onClick={toggleColorMode} />
          <ConnectLink />
        </Box>
      </Box>
    </Box>
  )
}

function ThemeToggle({
  label,
  onClick,
  compact = false,
}: {
  label: string
  onClick: () => void
  compact?: boolean
}) {
  const tokens = useTokens()
  const visible = label === 'light' ? 'Light' : 'Dark'

  return (
    <Button
      onClick={onClick}
      aria-label={label === 'light' ? 'Switch to light theme' : 'Switch to dark theme'}
      sx={{
        minWidth: compact ? 44 : 82,
        width: compact ? 44 : 'auto',
        height: 44,
        px: compact ? 0 : '12px',
        borderRadius: '6px',
        border: '1px solid',
        borderColor: tokens.border,
        bgcolor: tokens.card,
        color: tokens.heading,
        fontWeight: 500,
        fontSize: 13,
        gap: '6px',
        '&:hover': { bgcolor: tokens.card, borderColor: tokens.accent },
        ...focusRing(tokens.accent),
      }}
    >
      <DesignIcon name="theme" />
      {compact ? null : visible}
    </Button>
  )
}

function ConnectLink() {
  const tokens = useTokens()
  return (
    <Button
      href="#contact"
      sx={{
        height: 44,
        px: '12px',
        borderRadius: '6px',
        border: '1px solid',
        borderColor: tokens.border,
        bgcolor: 'transparent',
        color: tokens.heading,
        fontWeight: 600,
        fontSize: 14,
        gap: '8px',
        whiteSpace: 'nowrap',
        '&:hover': { bgcolor: 'transparent', borderColor: tokens.accent },
        ...focusRing(tokens.accent),
      }}
    >
      Let’s connect
      <DesignIcon name="arrow" />
    </Button>
  )
}

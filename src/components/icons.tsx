import { Box } from '@mui/material'
import { useColorMode } from '../color-mode'
import darkArrow from '../assets/icons/dark/arrow.svg'
import darkArrowPrimary from '../assets/icons/dark/arrow-primary.svg'
import darkArrowSecondary from '../assets/icons/dark/arrow-secondary.svg'
import darkArrowCard from '../assets/icons/dark/arrow-card.svg'
import darkArrowContact from '../assets/icons/dark/arrow-contact.svg'
import darkArrowUp from '../assets/icons/dark/arrow-up.svg'
import darkSun from '../assets/icons/dark/sun.svg'
import lightArrow from '../assets/icons/light/arrow.svg'
import lightArrowPrimary from '../assets/icons/light/arrow-primary.svg'
import lightArrowSecondary from '../assets/icons/light/arrow-secondary.svg'
import lightArrowCard from '../assets/icons/light/arrow-card.svg'
import lightArrowContact from '../assets/icons/light/arrow-contact.svg'
import lightArrowUp from '../assets/icons/light/arrow-up.svg'
import lightMoon from '../assets/icons/light/moon.svg'

const darkIcons = {
  arrow: darkArrow,
  arrowPrimary: darkArrowPrimary,
  arrowSecondary: darkArrowSecondary,
  arrowCard: darkArrowCard,
  arrowContact: darkArrowContact,
  arrowUp: darkArrowUp,
  theme: darkSun,
}

const lightIcons = {
  arrow: lightArrow,
  arrowPrimary: lightArrowPrimary,
  arrowSecondary: lightArrowSecondary,
  arrowCard: lightArrowCard,
  arrowContact: lightArrowContact,
  arrowUp: lightArrowUp,
  theme: lightMoon,
}

export type IconName = keyof typeof darkIcons

export function DesignIcon({ name }: { name: IconName }) {
  const { mode } = useColorMode()
  const src = (mode === 'dark' ? darkIcons : lightIcons)[name]

  return <Box component="img" alt="" src={src} sx={{ display: 'block', flexShrink: 0 }} />
}

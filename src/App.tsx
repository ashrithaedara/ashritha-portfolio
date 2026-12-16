import { useEffect, useState } from 'react'
import { Box } from '@mui/material'
import { useTokens } from './theme'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { Highlights } from './components/Highlights'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { focusRing } from './components/ui'

const sections = ['about', 'experience', 'skills', 'projects', 'education', 'achievements', 'contact']

export default function App() {
  const tokens = useTokens()
  const [active, setActive] = useState('about')

  useEffect(() => {
    const nodes = sections
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-15% 0px -55% 0px', threshold: [0.15, 0.35, 0.6] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <Box sx={{ bgcolor: tokens.bg, color: tokens.text, minHeight: '100vh' }}>
      <Box
        component="a"
        href="#about"
        sx={{
          position: 'absolute',
          left: 16,
          top: -48,
          zIndex: 30,
          px: 1.5,
          py: 1,
          borderRadius: '6px',
          bgcolor: tokens.primary,
          color: tokens.onPrimary,
          textDecoration: 'none',
          fontWeight: 600,
          '&:focus': { top: 16 },
          ...focusRing(tokens.accent),
        }}
      >
        Skip to content
      </Box>
      <Header active={active} />
      <Box component="main">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Highlights />
        <Contact />
      </Box>
      <Footer />
    </Box>
  )
}

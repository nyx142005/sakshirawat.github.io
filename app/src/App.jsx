import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { reducedMotion } from './lib/motion.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import FieldLog from './components/FieldLog.jsx'
import Projects from './components/Projects.jsx'
import Path from './components/Path.jsx'
import Skills from './components/Skills.jsx'
import Goal from './components/Goal.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#061a14' : '#d3ecd9')
  }, [theme])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Private browsing: the choice just lasts for this visit.
    }
    setTheme(next)
  }

  // Eased wheel scrolling on desktop. Touch keeps the phone's own native scrolling.
  useEffect(() => {
    if (reducedMotion()) return
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 })
    return () => lenis.destroy()
  }, [])

  // Plants only sway while their section is near the screen, which keeps phones smooth.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(({ target, isIntersecting }) => target.classList.toggle('resting', !isIntersecting)),
      { rootMargin: '80px' },
    )
    document.querySelectorAll('main > section').forEach((section) => io.observe(section))
    return () => io.disconnect()
  }, [])

  // The browser looks for a #section link target before React has rendered it,
  // so jump there once the page exists.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero night={theme === 'dark'} />
        <FieldLog />
        <Projects />
        <Path />
        <Skills />
        <Goal />
        <Contact />
      </main>
    </>
  )
}

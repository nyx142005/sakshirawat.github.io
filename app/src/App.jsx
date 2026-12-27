import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import FieldLog from './components/FieldLog.jsx'
import Projects from './components/Projects.jsx'
import Path from './components/Path.jsx'
import Certifications from './components/Certifications.jsx'
import Skills from './components/Skills.jsx'
import Goal from './components/Goal.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // The browser looks for a #section link target before React has rendered it,
  // so jump there once the page exists.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className="wrap">
      <Header />
      <main>
        <Hero />
        <FieldLog />
        <Projects />
        <Path />
        <Certifications />
        <Skills />
        <Goal />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

import { useRef, useState } from 'react'
import { Banana, Grass, Palm } from '../art/Plants.jsx'
import Hills from '../art/Hills.jsx'
import Particles from '../art/Particles.jsx'
import { EMAIL } from '../data/contact.js'
import ContactForm from './ContactForm.jsx'
import Reveal from './Reveal.jsx'

const IDLE_LABEL = 'Copy email'

export default function Contact() {
  const mailRef = useRef(null)
  const [label, setLabel] = useState(IDLE_LABEL)

  function selectEmail() {
    const range = document.createRange()
    range.selectNodeContents(mailRef.current)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    setLabel('Selected, press copy')
  }

  async function copyEmail() {
    setTimeout(() => setLabel(IDLE_LABEL), 2200)
    try {
      await navigator.clipboard.writeText(EMAIL)
      setLabel('Copied')
    } catch {
      // Clipboard blocked or unavailable: select the address so it can be copied by hand.
      selectEmail()
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="dusk" aria-hidden="true">
        <div className="dusk-orb" />
        <Hills layer="far" />
        <Hills layer="mid" />
        <Palm className="sway dusk-palm-a" seed={31} height={640} lean={22} />
        <Palm className="sway dusk-palm-b" seed={33} height={720} lean={-20} />
        <Palm className="sway dusk-palm-c" seed={36} height={560} lean={14} />
        <Banana className="sway dusk-banana" seed={35} />
        <Grass className="wind dusk-grass" tone={1} seed={34} blades={210} />
      </div>
      <Particles night count={34} />
      <div className="wrap contact-body">
        <Reveal className="contact-copy">
          <h2>Let's talk</h2>
          <p>I'm looking for a role in agricultural research and development where I can work hands-on, keep accurate records and keep learning. I'm happy to share my CV on request.</p>
          <p className="mail" id="mail" ref={mailRef}>{EMAIL}</p>
          <div className="cta">
            <a className="btn line-btn" href={`mailto:${EMAIL}`}>Email me</a>
            <button className="btn line-btn" id="copy" type="button" onClick={copyEmail} aria-live="polite">{label}</button>
          </div>
        </Reveal>
        <Reveal delay={150}><ContactForm /></Reveal>
      </div>
      <footer>Sakshi Rawat · Kalyan, Maharashtra</footer>
    </section>
  )
}

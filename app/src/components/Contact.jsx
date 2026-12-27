import { useRef, useState } from 'react'

const EMAIL = 'svsrwork2005@gmail.com'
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
    <section id="contact" className="contact">
      <h2>Let's talk</h2>
      <p>I'm looking for a role in agricultural research and development where I can work hands-on, keep accurate records and keep learning. I'm happy to share my CV on request.</p>
      <div className="mailrow">
        <code id="mail" ref={mailRef}>{EMAIL}</code>
        <button className="btn" id="copy" type="button" onClick={copyEmail}>{label}</button>
      </div>
    </section>
  )
}

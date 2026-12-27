import { useEffect, useRef, useState } from 'react'
import { Marigold } from '../art/Plants.jsx'
import { EMAIL, FORM_ENDPOINT } from '../data/contact.js'

const GIVE_UP_MS = 75000 // FormSubmit can take most of a minute when it's busy
const SLOW_MS = 6000

class Refused extends Error {}

/** Resolves when delivered, throws Refused when definitely not, and anything else when unknown. */
async function send({ name, email, message, _honey }) {
  if (navigator.onLine === false) throw new Refused('Offline')
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), GIVE_UP_MS)
  try {
    // Form encoding, not JSON: it spares the browser an extra permission request first.
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new URLSearchParams({
        name,
        email,
        message: message || 'No message added',
        _subject: `Portfolio message from ${name}`,
        _template: 'table',
        _honey,
      }),
      signal: controller.signal,
    })
    const result = await response.json()
    // FormSubmit answers 200 even when it refuses, with success as the string "false".
    if (String(result.success) !== 'true') throw new Refused(result.message || `Status ${response.status}`)
  } finally {
    clearTimeout(timer)
  }
}

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle, sending, slow, sent, failed, unsure
  const busy = status === 'sending' || status === 'slow'
  const thanks = useRef(null)

  useEffect(() => {
    if (status === 'sent') thanks.current.focus({ preventScroll: true })
  }, [status])

  async function onSubmit(e) {
    e.preventDefault()
    if (busy) return
    const values = Object.fromEntries(
      [...new FormData(e.currentTarget)].map(([key, value]) => [key, value.trim()]),
    )
    setStatus('sending')
    const slow = setTimeout(() => setStatus('slow'), SLOW_MS)
    try {
      await send(values)
      setStatus('sent')
    } catch (error) {
      console.warn('Contact form:', error.message)
      setStatus(error instanceof Refused ? 'failed' : 'unsure')
    } finally {
      clearTimeout(slow)
    }
  }

  if (status === 'sent') {
    return (
      <div className="note note-sent" ref={thanks} tabIndex={-1} role="status">
        <svg viewBox="-50 -50 100 100" aria-hidden="true"><g className="unfurl"><Marigold r={46} /></g></svg>
        <h3>Message sent</h3>
        <p>Thank you for writing. I'll reply to the email address you gave.</p>
        <button type="button" className="btn line-btn" onClick={() => setStatus('idle')}>Send another</button>
      </div>
    )
  }

  return (
    <form className="note" onSubmit={onSubmit} aria-label="Send me a message">
      <h3>Send me a message</h3>
      <label>
        Your name
        <input name="name" type="text" required maxLength={80} autoComplete="name" pattern=".*\S.*" title="Please enter your name" />
      </label>
      <label>
        Your email
        <input name="email" type="email" required maxLength={120} autoComplete="email" inputMode="email" />
      </label>
      <label>
        <span>Why are you reaching out? <em>(optional)</em></span>
        <textarea name="message" rows={4} maxLength={2000} />
      </label>
      {/* Hidden from people; bots that fill it in are ignored. */}
      <input className="honey" name="_honey" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn solid" aria-disabled={busy}>
        {busy ? 'Sending…' : 'Send message'}
      </button>
      <p className="note-status note-wait" role="status">
        {status === 'slow' && 'The mail service is slow right now. Please keep this page open, this can take up to a minute.'}
      </p>
      <p className="note-status" role="alert">
        {status === 'failed' && <>That didn't send. Please try again, or email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
        {status === 'unsure' && <>I couldn't confirm that this was delivered. It may have reached me, but to be safe you can also email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
      </p>
      <p className="note-small">Delivered to my inbox through FormSubmit.</p>
    </form>
  )
}

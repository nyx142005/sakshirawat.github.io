import { useEffect, useRef, useState } from 'react'
import { onScrollFrame } from '../lib/motion.js'

const links = [
  ['log', 'Field log'],
  ['work', 'Projects'],
  ['path', 'Path'],
  ['skills', 'Skills'],
  ['goal', 'Goals'],
  ['contact', 'Contact'],
]

const Sprout = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="logo">
    <path d="M16 30Q17 21 16 15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <path className="logo-a" d="M16 17C4 17 3 8 4 5C12 5 17 9 16 17Z" />
    <path className="logo-b" d="M16 14C16 5 22 1 29 2C29 9 25 14 16 14Z" />
  </svg>
)

function ThemeButton({ theme, onClick }) {
  const night = theme === 'dark'
  return (
    <button type="button" className="icon-btn theme-btn" onClick={onClick} aria-label={night ? 'Switch to morning colours' : 'Switch to night colours'}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className={night ? 'is-night' : ''}>
        <g className="sun-icon">
          <circle cx="12" cy="12" r="4.6" fill="currentColor" />
          <path d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M4.9 19.1l1.9-1.9M17.2 6.8l1.9-1.9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </g>
        <path className="moon-icon" d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z" fill="currentColor" />
      </svg>
    </button>
  )
}

export default function Header({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const menu = useRef(null)

  useEffect(
    () =>
      onScrollFrame(() => {
        setScrolled(window.scrollY > 40)
        const line = window.innerHeight * 0.4
        let current = ''
        for (const [id] of links) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= line) current = id
        }
        setActive(current)
      }),
    [],
  )

  // The menu is phone-only, so close it if the window grows past that.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 861px)')
    const close = () => wide.matches && menu.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  return (
    <>
      <header className={`top ${scrolled ? 'scrolled' : ''}`}>
        <div className="bar">
          <a className="brand" href="#top"><Sprout />Sakshi Rawat</a>
          <nav aria-label="Main">
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
            ))}
          </nav>
          <div className="bar-actions">
            <ThemeButton theme={theme} onClick={onToggleTheme} />
            <button type="button" className="icon-btn menu-btn" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menu} className="menu" aria-label="Menu" onClick={(e) => e.target === menu.current && menu.current.close()}>
        <div className="menu-body">
          <button type="button" className="icon-btn menu-close" aria-label="Close menu" onClick={() => menu.current.close()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
          <nav aria-label="Menu">
            {links.map(([id, label], i) => (
              <a key={id} href={`#${id}`} style={{ '--i': i }} aria-current={active === id ? 'true' : undefined} onClick={() => menu.current.close()}>{label}</a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  )
}

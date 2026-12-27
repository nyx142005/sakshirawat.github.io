import { useEffect, useRef } from 'react'
import profile from '../assets/profile.jpg'
import { leaf, vine } from '../lib/botany.js'
import { onScrollFrame, reducedMotion } from '../lib/motion.js'
import { Banana, Frond, Grass, Marigold, Palm } from '../art/Plants.jsx'
import Hills from '../art/Hills.jsx'
import Particles from '../art/Particles.jsx'

// A creeper that climbs the left side of the arch, crosses the top and hangs down the right.
const archCurve = (s) => {
  const wobble = 8 * Math.sin(s * 34)
  const along = s * 1130
  if (along < 300) return [-3 + wobble, 500 - along]
  if (along < 928) {
    const a = Math.PI + (along - 300) / 200
    return [200 + Math.cos(a) * (203 + wobble), 200 + Math.sin(a) * (203 + wobble)]
  }
  return [403 + wobble, 200 + along - 928]
}
const creeper = vine(archCurve, 160)
const creeperLeaves = Array.from({ length: 40 }, (_, i) => {
  const s = 0.015 + (i / 40) * 0.98
  return { s, ...creeper.at(s), side: i % 2 ? 1 : -1, size: 25 + ((i * 7) % 5) * 5, tone: 1 + ((i * 5) % 4) }
})
const blooms = [[0.1, 17], [0.35, 21], [0.44, 14], [0.83, 18]].map(([s, r]) => ({ s, r, ...creeper.at(s) }))

function Arch() {
  return (
    <div className="arch-wrap" data-depth="-0.05">
      <div className="arch"><img alt="Sakshi Rawat" src={profile} width="960" height="1200" fetchPriority="high" /></div>
      <svg className="creeper" viewBox="0 0 400 500" aria-hidden="true">
        <path className="creeper-stem" d={creeper.d} pathLength="1" />
        {creeperLeaves.map(({ s, x, y, angle, side, size, tone }) => (
          <g key={s} transform={`translate(${x} ${y}) rotate(${angle + 90 + side * 58})`}>
            <path className={`unfurl tone-${tone}`} style={{ '--at': `${500 + s * 2100}ms` }} d={leaf(size, size * 0.36)} />
          </g>
        ))}
        {blooms.map(({ s, x, y, r }) => (
          <g key={s} transform={`translate(${x} ${y})`}>
            <g className="unfurl" style={{ '--at': `${1000 + s * 2300}ms` }}><Marigold r={r} /></g>
          </g>
        ))}
      </svg>
    </div>
  )
}

export default function Hero({ night }) {
  const root = useRef(null)

  // Layers drift at different speeds as you scroll, and lean slightly towards the mouse.
  useEffect(() => {
    if (reducedMotion()) return
    const el = root.current
    const layers = [...el.querySelectorAll('[data-depth]')].map((node) => [node, Number(node.dataset.depth)])
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let target = 0
    let lean = 0
    let frame = 0

    const paint = () => {
      const y = window.scrollY
      if (y > el.offsetHeight) return
      for (const [node, depth] of layers) {
        node.style.transform = `translate3d(${(lean * depth * -70).toFixed(2)}px, ${(y * depth).toFixed(2)}px, 0)`
      }
    }
    const ease = () => {
      lean += (target - lean) * 0.07
      paint()
      frame = Math.abs(target - lean) > 0.002 ? requestAnimationFrame(ease) : 0
    }
    const move = (e) => {
      target = (e.clientX / window.innerWidth) * 2 - 1
      if (!frame) frame = requestAnimationFrame(ease)
    }
    const stop = onScrollFrame(paint)
    if (finePointer) el.addEventListener('pointermove', move)
    return () => {
      stop()
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <section className="hero" id="top" ref={root}>
      <div className="scene" aria-hidden="true">
        <div className="stars" />
        <div className="layer" data-depth="0.5"><div className="orb" /></div>
        <div className="layer rise" data-depth="0.36"><Hills layer="far" /></div>
        <div className="mist mist-a" />
        <div className="layer rise rise-2" data-depth="0.24"><Hills layer="mid" /></div>
        <div className="mist mist-b" />
        <div className="layer rise rise-3" data-depth="0.12">
          <Palm className="sway palm-a" seed={3} height={620} lean={22} />
          <Palm className="sway palm-b" seed={8} height={720} lean={-16} />
          <Palm className="sway palm-c" seed={5} height={560} lean={18} />
          <Hills layer="terraces" />
        </div>
      </div>

      <Particles night={night} />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status"><i></i>Seeking a research and development role in agriculture</p>
          <h1>
            <span className="line"><span>I learn crops by</span></span>{' '}
            <span className="line"><em>working them.</em></span>
          </h1>
          <p className="lead">
            I'm a BSc (Hons) Agriculture graduate from Kalyan, Maharashtra. I spent 20 weeks living and
            working in rural Salgaon, led two teams of 12 on mushroom and nursery projects, and learned to
            keep careful records along the way.
          </p>
          <div className="cta">
            <a className="btn solid" href="#work">See my projects</a>
            <a className="btn line-btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <Arch />
      </div>

      <div className="fore" aria-hidden="true">
        <div className="layer" data-depth="-0.1">
          <Frond className="sway frond-a" tone={2} seed={4} droop={150} />
          <Frond className="sway frond-b" tone={3} seed={9} droop={210} />
        </div>
        <div className="layer" data-depth="-0.08">
          <Banana className="sway banana-a" seed={2} />
          <Banana className="sway banana-b" seed={6} />
        </div>
        <Grass className="wind grass-a" tone={2} seed={2} />
        <Grass className="wind grass-b" tone={1} seed={7} blades={210} min={0.25} />
      </div>
    </section>
  )
}

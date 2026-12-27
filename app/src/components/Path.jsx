import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { leaf, vine } from '../lib/botany.js'
import { clamp, onScrollFrame, reducedMotion } from '../lib/motion.js'
import { Marigold } from '../art/Plants.jsx'
import Reveal from './Reveal.jsx'

const steps = [
  {
    kind: 'Education',
    title: 'BSc (Hons) Agriculture',
    when: '2022 to 2026',
    detail:
      'Chhatrapati Shivaji College of Agriculture, affiliated to Dr. Balasaheb Sawant Konkan Krishi Vidyapeeth, Dapoli. CGPA 7.59\u00a0/\u00a010.',
  },
  {
    id: 'certs',
    kind: 'Certification',
    title: 'Regenerative Agriculture Training Program',
    when: 'Feb 2025',
    detail: 'Mahindra Pride Classroom, Nandini Foundation',
  },
  { kind: 'Certification', title: 'NCC "C" Certificate', when: 'Jul 2025', detail: 'National Cadet Corps' },
  {
    kind: 'Work',
    title: 'Data Entry Operator, Bantom Laboratories',
    when: 'Jun to Nov 2026',
    detail:
      'Recorded 10+ outward and 5+ inward stock entries a day plus returns, built Excel reports for management, scheduled appointments by email and kept warehouse records in order.',
  },
]

/** A stem as tall as the list that grows, leaf by leaf, as the reader scrolls. */
function GrowingVine({ height, nodes }) {
  const svg = useRef(null)
  const { d, leaves } = useMemo(() => {
    const stem = vine((s) => [50 + 16 * Math.sin((s * height) / 62), s * height], Math.max(Math.round(height / 7), 20))
    const count = Math.round(height / 34)
    return {
      d: stem.d,
      leaves: Array.from({ length: count }, (_, i) => {
        const s = (i + 0.6) / count
        return { s, ...stem.at(s), side: i % 2 ? 1 : -1, size: 24 + ((i * 5) % 4) * 6, tone: 1 + ((i * 3) % 4) }
      }),
    }
  }, [height])

  useEffect(() => {
    const el = svg.current
    const stem = el.querySelector('.path-stem')
    const grown = [...el.querySelectorAll('[data-s]')].map((node) => [node, Number(node.dataset.s)])
    const still = reducedMotion()
    let last = -1
    return onScrollFrame(() => {
      const box = el.getBoundingClientRect()
      const p = still ? 1 : clamp((window.innerHeight * 0.72 - box.top) / box.height)
      if (p === last) return
      last = p
      stem.style.strokeDashoffset = 1 - p
      for (const [node, s] of grown) node.classList.toggle('open', p >= s)
    })
  }, [d, nodes])

  return (
    <svg ref={svg} className="path-vine" viewBox={`0 0 100 ${height}`} style={{ height }} aria-hidden="true">
      <path className="path-ghost" d={d} />
      <path className="path-stem" d={d} pathLength="1" />
      {leaves.map(({ s, x, y, angle, side, size, tone }) => (
        <g key={s} transform={`translate(${x} ${y}) rotate(${angle + 90 + side * 62})`}>
          <path data-s={s} className={`bud tone-${tone}`} d={leaf(size, size * 0.34)} />
        </g>
      ))}
      {nodes.map((y) => (
        <g key={y} transform={`translate(${50 + 16 * Math.sin(y / 62)} ${y})`}>
          <g data-s={y / height} className="bud"><Marigold r={19} /></g>
        </g>
      ))}
    </svg>
  )
}

export default function Path() {
  const list = useRef(null)
  const [size, setSize] = useState({ height: 900, nodes: [] })

  useLayoutEffect(() => {
    const measure = () => {
      const height = list.current.offsetHeight
      const nodes = [...list.current.children].map((li) => li.offsetTop + 26)
      setSize((prev) => (prev.height === height && prev.nodes.join() === nodes.join() ? prev : { height, nodes }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(list.current)
    return () => ro.disconnect()
  }, [])

  return (
    <section id="path" className="path-section">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Path</h2>
          <p>Education, certificates and work, oldest first.</p>
        </Reveal>
        <div className="path-body">
          <GrowingVine {...size} />
          <ol ref={list} className="path-list">
            {steps.map(({ id, kind, title, when, detail }) => (
              <li key={title} id={id}>
                <Reveal className="path-item">
                  <p className="when">{when}</p>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <p className="kind">{kind}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

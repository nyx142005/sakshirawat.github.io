import { useEffect, useState } from 'react'
import { reducedMotion, useInView } from '../lib/motion.js'
import { Grass } from '../art/Plants.jsx'
import Hills from '../art/Hills.jsx'
import Particles from '../art/Particles.jsx'
import { MarigoldBush, MushroomBed, PaddyRatio, SalgaonPalm, SpeciesTree, TwinSaplings } from '../art/Specimens.jsx'
import Reveal from './Reveal.jsx'

const stats = [
  { value: 20, label: 'weeks of rural immersion in Salgaon', Art: SalgaonPalm },
  { value: 100, label: 'mushroom beds filled across 3 batches', Art: MushroomBed },
  { value: 50, suffix: '+', label: 'villagers reached through programmes and workshops', Art: MarigoldBush },
  { text: '2 × 12', label: 'two teams of 12 members led across modules', Art: TwinSaplings },
  { value: 62, label: 'plant species grown in the nursery module', Art: SpeciesTree },
  { value: 1.27, decimals: 2, label: 'benefit-cost ratio on the mushroom unit', Art: PaddyRatio },
]

function CountUp({ value, decimals = 0, suffix = '', run }) {
  const [shown, setShown] = useState(value)
  useEffect(() => {
    if (!run || reducedMotion()) return
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / 1500, 1)
      setShown(value * (1 - Math.pow(1 - t, 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
      else setShown(value)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      setShown(value)
    }
  }, [run, value])
  return <><span aria-hidden="true">{shown.toFixed(decimals)}{suffix}</span><span className="sr-only">{value}{suffix}</span></>
}

function Specimen({ stat, index }) {
  const [ref, inView] = useInView({ margin: '0px 0px -20% 0px' })
  const { Art, text, label } = stat
  return (
    <li ref={ref} className={`specimen ${inView ? 'in' : ''}`} style={{ '--i': index }}>
      <div className="specimen-art" aria-hidden="true">
        <Art />
        <Grass tone={1} seed={50 + index} blades={230} min={0.2} />
      </div>
      <p>
        <b>{text ?? <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} run={inView} />}</b>
        <span>{label}</span>
      </p>
    </li>
  )
}

export default function FieldLog() {
  return (
    <section id="log" className="log-section">
      <Particles night count={22} />
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Field log</h2>
          <p>My fieldwork and college projects, in numbers.</p>
        </Reveal>
        <div className="garden-bed">
          <div className="log-backdrop" aria-hidden="true"><Hills layer="far" /><Hills layer="mid" /></div>
          <ul className="garden">
            {stats.map((stat, i) => <Specimen key={stat.label} stat={stat} index={i} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}

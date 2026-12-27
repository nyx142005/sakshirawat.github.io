import { useEffect, useRef } from 'react'
import { clamp, onScrollFrame, reducedMotion } from '../lib/motion.js'
import Reveal from './Reveal.jsx'

const TEXT =
  "I want to build my career in agricultural research and development. Running a mushroom unit and growing 62 plant species in a college nursery taught me how much I enjoy testing what works, recording data carefully and turning it into clear results. I want to bring that into a research team: field trials, data collection, analysis and reporting, working on crop production, regenerative farming and better planting material. I'm happy to start as a research assistant or trainee and grow from there."

export default function Goal() {
  const ref = useRef(null)

  // Words brighten as they pass the reading line.
  useEffect(() => {
    const el = ref.current
    const words = [...el.children]
    if (reducedMotion()) {
      words.forEach((word) => word.classList.add('lit'))
      return
    }
    let lit = 0
    return onScrollFrame(() => {
      const box = el.getBoundingClientRect()
      const p = clamp((window.innerHeight * 0.82 - box.top) / (box.height + window.innerHeight * 0.22))
      const next = Math.ceil(p * words.length)
      while (lit < next) words[lit++].classList.add('lit')
      while (lit > next) words[--lit].classList.remove('lit')
    })
  }, [])

  return (
    <section id="goal" className="goal-section">
      <div className="wrap">
        <Reveal as="h2">Where I want to go</Reveal>
        <p className="goal-text" ref={ref}>
          {TEXT.split(' ').map((word, i) => <span key={i}>{word} </span>)}
        </p>
      </div>
    </section>
  )
}

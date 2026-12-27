import { useState } from 'react'
import { projects } from '../data/projects.js'
import { useInView } from '../lib/motion.js'
import Lightbox from './Lightbox.jsx'
import PhotoDeck from './PhotoDeck.jsx'
import Reveal from './Reveal.jsx'
import Village from './Village.jsx'

const PhotoButton = ({ photo, onOpen }) => (
  <button type="button" className="photo-btn" onClick={onOpen} aria-label={`Enlarge photo: ${photo.caption}`}>
    <img loading="lazy" src={photo.src} alt="" width={photo.width} height={photo.height} />
  </button>
)

// Keep amounts and ratios such as "Rs 8,450" or "1 : 1.11" on one line.
const tidy = (text) => text.replace(/Rs (?=\d)/g, 'Rs\u00a0').replace(/ : /g, '\u00a0:\u00a0')

function Collage({ photos, onOpen }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`collage ${inView ? 'in' : ''}`}>
      {photos.map((photo, i) => (
        <figure key={photo.src} style={{ '--delay': `${i * 140}ms` }}>
          <PhotoButton photo={photo} onOpen={() => onOpen(i)} />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

const Figures = ({ figures }) => (
  <dl className="figures">
    {figures.map(({ value, label }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
  </dl>
)

function Bars({ bars }) {
  const [ref, inView] = useInView()
  const max = Math.max(...bars.map((b) => b.value))
  return (
    <ul ref={ref} className={`bars ${inView ? 'in' : ''}`}>
      {bars.map(({ value, label }, i) => (
        <li key={label} style={{ '--w': value / max, '--delay': `${i * 130}ms` }}><b>{value}</b> {label}<i></i></li>
      ))}
    </ul>
  )
}

const Mix = ({ mix }) => (
  <ul className="mix">
    {mix.map(({ parts, label }) => <li key={label} style={{ flexGrow: parts }}><b>{parts}</b> {label}</li>)}
  </ul>
)

function Project({ project, onOpen }) {
  const { meta, title, points, result, photos, tone, figures, bars, mix, scene } = project
  return (
    <article className={`project tone-bg-${tone}`}>
      <Reveal className="project-text">
        <p className="project-meta">{meta.map((line) => <span key={line}>{line}</span>)}</p>
        <h3>{title}</h3>
        {figures && <Figures figures={figures} />}
        {bars && <Bars bars={bars} />}
        {mix && <Mix mix={mix} />}
        <ul className="points">{points.map((point) => <li key={point}>{tidy(point)}</li>)}</ul>
        {result && <p className="result">Result: <strong>{result}</strong></p>}
      </Reveal>
      {scene && <Village />}
      {photos && (photos.length > 3
        ? <PhotoDeck photos={photos} label={`Photos: ${title}`} onOpen={onOpen} />
        : <Collage photos={photos} onOpen={onOpen} />)}
    </article>
  )
}

export default function Projects() {
  const [viewer, setViewer] = useState(null)
  return (
    <section id="work" className="work-section">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Projects</h2>
          <p>Hands-on work from my final-year modules and my time in rural Salgaon.</p>
        </Reveal>
        {projects.map((project) => (
          <Project key={project.title} project={project} onOpen={(index) => setViewer({ photos: project.photos, index })} />
        ))}
      </div>
      {viewer && (
        <Lightbox
          photos={viewer.photos}
          index={viewer.index}
          onChange={(index) => setViewer((v) => ({ ...v, index }))}
          onClose={() => setViewer(null)}
        />
      )}
    </section>
  )
}

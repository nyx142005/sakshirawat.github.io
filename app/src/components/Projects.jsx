import { Fragment } from 'react'
import { projects } from '../data/projects.js'

function Project({ meta, title, points, result, photos }) {
  return (
    <article className="entry">
      <div className="mono">
        {meta.map((line, i) => (
          <Fragment key={line}>{i > 0 && <br />}{line}</Fragment>
        ))}
      </div>
      <div>
        <h3>{title}</h3>
        <ul>
          {points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        {result && <span className="res">Result: <strong>{result}</strong></span>}
        {photos && (
          <div className="gallery">
            {photos.map(({ src, caption }) => (
              <figure key={src}>
                <img loading="lazy" alt={caption} src={src} />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="work">
      <h2>Projects</h2>
      <p className="sub">Hands-on work from my final-year modules and my time in rural Salgaon.</p>
      {projects.map((project) => <Project key={project.title} {...project} />)}
    </section>
  )
}

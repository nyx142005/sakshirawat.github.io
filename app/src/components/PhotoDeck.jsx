import { useEffect, useRef, useState } from 'react'
import { clamp, reducedMotion, useInView } from '../lib/motion.js'

const TILTS = [-4, 3.5, -2.5, 5, -5, 2.5]
const THROW_MS = 300
const VISIBLE = 4

/**
 * A pile of printed photos. Swipe or drag the top card away and it slides to the
 * back of the pile; tapping it opens the full photo.
 */
export default function PhotoDeck({ photos, label, onOpen }) {
  const count = photos.length
  const [top, setTop] = useState(0)
  const [thrown, setThrown] = useState(null) // { index, side } while a card is in the air
  const [deck, inView] = useInView({ margin: '0px 0px -25% 0px' })
  const drag = useRef(null)
  const wasDragged = useRef(false)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  // Both directions work in two beats: a card flies out to the side, then lands in its new place.
  const move = (by, side) => {
    if (thrown) return
    setThrown({ index: by > 0 ? top : (top - 1 + count) % count, side })
    timer.current = setTimeout(() => {
      setTop((t) => (t + by + count) % count)
      setThrown(null)
    }, reducedMotion() ? 0 : THROW_MS)
  }
  const next = (side = -1) => move(1, side)
  const back = () => move(-1, -1)

  const pull = (dx, dy) => {
    deck.current.style.setProperty('--dx', `${dx}px`)
    deck.current.style.setProperty('--dy', `${dy}px`)
    deck.current.style.setProperty('--turn', `${dx * 0.05}deg`)
    deck.current.style.setProperty('--pull', clamp(Math.abs(dx) / 160))
  }

  const onPointerDown = (e) => {
    if (thrown || e.button !== 0) return
    wasDragged.current = false
    drag.current = { x: e.clientX, y: e.clientY, at: e.timeStamp, id: e.pointerId, active: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || e.pointerId !== d.id) return
    const dx = e.clientX - d.x
    if (!d.active) {
      if (Math.abs(dx) < 7) return
      d.active = true
      wasDragged.current = true
      e.currentTarget.setPointerCapture(d.id)
      deck.current.classList.add('dragging')
    }
    pull(dx, (e.clientY - d.y) * 0.35)
  }
  const onPointerEnd = (e) => {
    const d = drag.current
    drag.current = null
    if (!d?.active) return
    deck.current.classList.remove('dragging')
    pull(0, 0)
    const dx = e.clientX - d.x
    const speed = Math.abs(dx) / Math.max(e.timeStamp - d.at, 1)
    if (e.type === 'pointerup' && (Math.abs(dx) > 90 || (speed > 0.45 && Math.abs(dx) > 25))) next(Math.sign(dx))
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') back()
  }

  return (
    <div className="deck-wrap" role="group" aria-label={label} onKeyDown={onKeyDown}>
      <div ref={deck} className={`deck ${inView ? 'in' : ''}`}>
        {photos.map((photo, i) => {
          const place = (i - top + count) % count
          const flying = thrown?.index === i
          const isTop = place === 0
          return (
            <figure
              key={photo.src}
              className={`card ${isTop ? 'is-top' : ''} ${flying ? 'flying' : ''} ${place >= VISIBLE ? 'buried' : ''}`}
              style={{
                '--place': Math.min(place, VISIBLE),
                '--tilt': `${TILTS[i % TILTS.length]}deg`,
                '--side': flying ? thrown.side : 0,
                zIndex: count - place,
              }}
              inert={!isTop}
              onPointerDown={isTop ? onPointerDown : undefined}
              onPointerMove={isTop ? onPointerMove : undefined}
              onPointerUp={isTop ? onPointerEnd : undefined}
              onPointerCancel={isTop ? onPointerEnd : undefined}
            >
              <button
                type="button"
                className="card-photo"
                aria-label={`Enlarge photo: ${photo.caption}`}
                onClick={() => !wasDragged.current && onOpen(i)}
              >
                <img loading="lazy" src={photo.src} alt="" width={photo.width} height={photo.height} draggable="false" />
              </button>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          )
        })}
      </div>
      <div className="deck-nav">
        <button type="button" className="icon-btn" aria-label="Previous photo" onClick={back}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <p aria-live="polite"><span className="sr-only">{photos[top].caption}, photo </span>{top + 1} of {count}</p>
        <button type="button" className="icon-btn" aria-label="Next photo" onClick={() => next()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  )
}

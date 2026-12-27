import { useEffect, useRef } from 'react'

/** Full-screen photo viewer. Arrow keys, buttons and swipes move between photos. */
export default function Lightbox({ photos, index, onChange, onClose }) {
  const dialog = useRef(null)
  const touch = useRef(null)
  const photo = photos[index]
  const step = (by) => onChange((index + by + photos.length) % photos.length)

  useEffect(() => {
    const el = dialog.current
    if (!el.open) el.showModal()
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  const onTouchEnd = (e) => {
    if (touch.current === null) return
    const moved = e.changedTouches[0].clientX - touch.current
    touch.current = null
    if (Math.abs(moved) > 45) step(moved < 0 ? 1 : -1)
  }

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Photo viewer"
      data-lenis-prevent
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => !e.target.closest('button, img') && dialog.current.close()}
      onTouchStart={(e) => { touch.current = e.touches.length === 1 ? e.touches[0].clientX : null }}
      onTouchEnd={onTouchEnd}
    >
      <figure key={photo.src}>
        <img src={photo.src} alt={photo.caption} width={photo.width} height={photo.height} />
        <figcaption aria-live="polite">{photo.caption} <span>{index + 1} of {photos.length}</span></figcaption>
      </figure>
      <button type="button" className="icon-btn lb-close" aria-label="Close photo" onClick={() => dialog.current.close()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <button type="button" className="icon-btn lb-prev" aria-label="Previous photo" onClick={() => step(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" className="icon-btn lb-next" aria-label="Next photo" onClick={() => step(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </dialog>
  )
}

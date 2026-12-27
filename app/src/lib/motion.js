import { useEffect, useRef, useState } from 'react'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const clamp = (n, lo = 0, hi = 1) => Math.min(Math.max(n, lo), hi)

// One shared scroll/resize listener for every scroll-linked effect on the page.
const subscribers = new Set()
let queued = false
function flush() {
  queued = false
  subscribers.forEach((fn) => fn())
}
function queue() {
  if (!queued) {
    queued = true
    requestAnimationFrame(flush)
  }
}
export function onScrollFrame(fn) {
  if (!subscribers.size) {
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
  }
  subscribers.add(fn)
  fn()
  return () => {
    subscribers.delete(fn)
    if (!subscribers.size) {
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }
}

/** True once the element has scrolled into view. */
export function useInView({ margin = '0px 0px -12% 0px', once = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) io.disconnect()
      },
      { rootMargin: margin },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [margin, once])
  return [ref, inView]
}

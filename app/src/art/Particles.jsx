import { useEffect, useRef } from 'react'
import { reducedMotion } from '../lib/motion.js'

/** Drifting pollen and leaves by day, blinking fireflies by night. Pauses off screen. */
export default function Particles({ night, count = 30 }) {
  const ref = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
    let width = 0
    let height = 0
    let frame = 0
    let last = 0

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    const total = window.innerWidth < 700 ? Math.round(count * 0.55) : count
    const bits = Array.from({ length: total }, (_, i) => ({
      x: Math.random(), y: Math.random(), size: 1 + Math.random() * 2,
      speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28, leaf: !night && i % 6 === 0,
    }))

    const glow = document.createElement('canvas')
    glow.width = glow.height = 48
    const g = glow.getContext('2d')
    const fill = g.createRadialGradient(24, 24, 0, 24, 24, 24)
    fill.addColorStop(0, night ? 'rgba(240,255,150,1)' : 'rgba(255,255,235,.95)')
    fill.addColorStop(0.18, night ? 'rgba(200,240,90,.75)' : 'rgba(255,248,200,.6)')
    fill.addColorStop(1, 'rgba(200,240,90,0)')
    g.fillStyle = fill
    g.fillRect(0, 0, 48, 48)

    const draw = (now) => {
      frame = requestAnimationFrame(draw)
      const dt = Math.min(now - last, 50) / 1000
      last = now
      const t = now / 1000
      ctx.clearRect(0, 0, width, height)
      for (const b of bits) {
        if (night) {
          b.x += Math.sin(t * 0.5 * b.speed + b.phase) * dt * 0.014
          b.y += Math.cos(t * 0.4 * b.speed + b.phase * 2) * dt * 0.018
        } else {
          b.x += dt * 0.012 * b.speed
          b.y += b.leaf ? dt * 0.035 * b.speed : Math.sin(t * b.speed + b.phase) * dt * 0.012
        }
        if (b.x > 1.03) b.x = -0.03
        if (b.x < -0.03) b.x = 1.03
        if (b.y > 1.03) b.y = -0.03
        if (b.y < -0.03) b.y = 1.03
        const x = b.x * width + (b.leaf ? Math.sin(t * b.speed + b.phase) * 26 : 0)
        const y = b.y * height
        if (b.leaf) {
          ctx.save()
          ctx.translate(x, y)
          ctx.rotate(t * 0.5 * b.speed + b.phase)
          ctx.scale(1, 0.55 + 0.45 * Math.sin(t * b.speed * 1.4 + b.phase))
          ctx.globalAlpha = 0.75
          ctx.fillStyle = '#4f9a3c'
          ctx.beginPath()
          ctx.moveTo(-8, 0)
          ctx.quadraticCurveTo(0, -6, 9, 0)
          ctx.quadraticCurveTo(0, 6, -8, 0)
          ctx.fill()
          ctx.restore()
        } else {
          const blink = night ? Math.max(Math.sin(t * 1.3 * b.speed + b.phase), 0) : 0.7
          const size = night ? b.size * 11 : b.size * 5
          ctx.globalAlpha = blink
          ctx.drawImage(glow, x - size / 2, y - size / 2, size, size)
        }
      }
      ctx.globalAlpha = 1
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    })
    io.observe(canvas)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      ro.disconnect()
    }
  }, [night, count])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}

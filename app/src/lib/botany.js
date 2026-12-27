// Small procedural plant toolkit. Everything returns SVG path strings, drawn from
// a seeded random so the same plant looks the same on every visit.

export function rng(seed) {
  let s = seed | 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const f = (n) => Math.round(n * 10) / 10
const pt = (p) => `${f(p[0])} ${f(p[1])}`
const rad = (deg) => (deg * Math.PI) / 180

const quad = (a, b, c, t) => {
  const u = 1 - t
  return [
    u * u * a[0] + 2 * u * t * b[0] + t * t * c[0],
    u * u * a[1] + 2 * u * t * b[1] + t * t * c[1],
  ]
}

/** A feathered palm frond growing from (x, y). Angle in degrees, 0 = right, -90 = up. */
export function frond({ x = 0, y = 0, length = 180, angle = -60, droop = 60, leaflets = 24, spread = 0.34, seed = 1 }) {
  const rand = rng(seed)
  const dir = [Math.cos(rad(angle)), Math.sin(rad(angle))]
  const p0 = [x, y]
  const p1 = [x + dir[0] * length * 0.55, y + dir[1] * length * 0.55 - droop * 0.15]
  const p2 = [x + dir[0] * length, y + dir[1] * length + droop]
  let blade = ''
  for (let i = 0; i < leaflets; i++) {
    const t = 0.1 + (i / (leaflets - 1)) * 0.9
    const p = quad(p0, p1, p2, t)
    const q = quad(p0, p1, p2, Math.min(t + 0.02, 1.02))
    const heading = Math.atan2(q[1] - p[1], q[0] - p[0])
    const size = length * spread * Math.pow(Math.sin(Math.PI * (0.14 + t * 0.78)), 0.75) * (0.88 + rand() * 0.24)
    for (const side of [-1, 1]) {
      const a = heading + side * rad(62 - t * 34 + rand() * 8)
      const tip = [p[0] + Math.cos(a) * size, p[1] + Math.sin(a) * size + size * 0.26]
      const mid = [p[0] + Math.cos(a) * size * 0.5, p[1] + Math.sin(a) * size * 0.5]
      const w = size * 0.075 + 0.8
      const nx = -Math.sin(a) * w
      const ny = Math.cos(a) * w
      blade += `M${pt(p)}Q${pt([mid[0] + nx, mid[1] + ny])} ${pt(tip)}Q${pt([mid[0] - nx, mid[1] - ny])} ${pt(p)}`
    }
  }
  return { blade, rib: `M${pt(p0)}Q${pt(p1)} ${pt(p2)}` }
}

/** A broad banana-type leaf growing up from (0, 0), with a few wind tears. */
export function broadLeaf({ length = 300, width = 60, bend = 40, tears = 4, seed = 1 }) {
  const rand = rng(seed)
  const steps = 36
  const mid = (t) => [bend * t * t, -length * t]
  const girth = (t) => width * Math.pow(Math.max(Math.sin(Math.PI * Math.pow(t, 0.78)), 0), 0.62)
  const normal = (t) => {
    const dx = 2 * bend * t
    const len = Math.hypot(dx, length)
    return [length / len, dx / len]
  }
  const side = (s) => {
    const cuts = new Set(Array.from({ length: tears }, () => 5 + Math.floor(rand() * (steps - 9))))
    let d = `M0 0`
    for (let i = 1; i < steps; i++) {
      const t = i / steps
      const m = mid(t)
      const n = normal(t)
      const w = girth(t) * s
      d += `L${pt([m[0] + n[0] * w, m[1] + n[1] * w - girth(t) * 0.18])}`
      if (cuts.has(i)) {
        const k = w * (0.3 + rand() * 0.3)
        d += `L${pt([m[0] + n[0] * k, m[1] + n[1] * k + 2])}`
      }
    }
    d += `L${pt(mid(1))}`
    for (let i = steps; i >= 0; i -= 4) d += `L${pt(mid(i / steps))}`
    return d + 'Z'
  }
  let veins = ''
  for (let i = 2; i < 17; i++) {
    const t = i / 18
    const m = mid(t)
    const n = normal(t)
    for (const s of [-1, 1]) {
      const w = girth(t) * 0.86 * s
      veins += `M${pt(m)}L${pt([m[0] + n[0] * w, m[1] + n[1] * w - girth(t) * 0.24])}`
    }
  }
  return { left: side(-1), right: side(1), veins, rib: `M0 0Q0 ${f(-length * 0.5)} ${pt(mid(1))}` }
}

/** Simple pointed leaf growing up from (0, 0). */
export const leaf = (length, width) =>
  `M0 0C${f(width)} ${f(-length * 0.25)} ${f(width * 0.9)} ${f(-length * 0.7)} 0 ${f(-length)}C${f(-width * 0.9)} ${f(-length * 0.7)} ${f(-width)} ${f(-length * 0.25)} 0 0Z`

/** A strip of grass blades standing on y = height. */
export function grass({ width = 1600, height = 160, blades = 170, seed = 1, min = 0.35 }) {
  const rand = rng(seed)
  let d = ''
  for (let i = 0; i < blades; i++) {
    const x = (i / blades) * width + (rand() - 0.5) * 16
    const h = height * (min + rand() * (1 - min)) * (0.75 + 0.25 * Math.sin(x / 90 + seed))
    const lean = (rand() - 0.5) * h * 0.75
    const w = 2.2 + rand() * 3.4
    d += `M${f(x - w)} ${height}Q${f(x - w * 0.4)} ${f(height - h * 0.6)} ${f(x + lean)} ${f(height - h)}Q${f(x + w * 1.1)} ${f(height - h * 0.5)} ${f(x + w)} ${height}Z`
  }
  return d
}

/** Rolling hill silhouette, closed to the bottom of the box. */
export function hill({ width = 1600, height = 600, base = 200, waves, phase = 0 }) {
  let d = `M0 ${height}`
  for (let x = 0; x <= width; x += 20) {
    let y = base
    for (const [amp, period, shift = 0] of waves) y += amp * Math.sin(x / period + shift + phase)
    d += `L${x} ${f(y)}`
  }
  return `${d}L${width} ${height}Z`
}

/** Points, tangents and a path for a vine following any curve fn(s) with s from 0 to 1. */
export function vine(curve, steps = 120) {
  let d = ''
  for (let i = 0; i <= steps; i++) d += `${i ? 'L' : 'M'}${pt(curve(i / steps))}`
  const at = (s) => {
    const a = curve(Math.max(s - 0.004, 0))
    const b = curve(Math.min(s + 0.004, 1))
    const [x, y] = curve(s)
    return { x: f(x), y: f(y), angle: f((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI) }
  }
  return { d, at }
}

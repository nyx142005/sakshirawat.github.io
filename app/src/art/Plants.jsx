import { broadLeaf, frond, grass, leaf, rng } from '../lib/botany.js'

const CROWN = [
  // [angle, length, droop, tone]
  [-168, 165, 95, 1], [-14, 168, 98, 1], [-140, 178, 60, 1], [-38, 176, 62, 1],
  [168, 128, 80, 2], [12, 130, 82, 2], [-116, 176, 26, 2], [-62, 176, 28, 2],
  [-155, 150, 70, 3], [-25, 152, 74, 3], [-90, 165, 8, 3],
]

/** Areca palm: thin ringed trunk, green crownshaft, arching fronds. */
export function Palm({ height = 640, lean = 14, seed = 1, className = '' }) {
  const cx = 210
  const top = 200
  const rand = rng(seed)
  const base = cx + lean
  const rings = []
  for (let y = top + 70; y < height; y += 15) {
    const t = (y - top) / (height - top)
    const x = cx + lean * t * t
    rings.push(`M${x - 6 - t * 2} ${y}q${6 + t * 2} 4 ${12 + t * 4} 0`)
  }
  return (
    <svg className={`plant ${className}`} viewBox={`0 0 420 ${height}`} aria-hidden="true">
      <path className="trunk" d={`M${cx - 5} ${top}Q${cx - 5} ${(top + height) / 2} ${base - 9} ${height}h18Q${cx + 7} ${(top + height) / 2} ${cx + 5} ${top}Z`} />
      <path className="trunk-rings" d={rings.join('')} />
      <path className="tone-3" d={`M${cx - 5} ${top - 14}q-6 44 -1 76h12q5 -32 -1 -76Z`} />
      {CROWN.map(([angle, length, droop, tone], i) => {
        const part = frond({
          x: cx, y: top - 8, angle: angle + (rand() - 0.5) * 8, length: length * (0.94 + rand() * 0.12),
          droop, leaflets: 20, spread: 0.36, seed: seed * 31 + i,
        })
        return (
          <g key={i} className={`tone-${tone}`}>
            <path d={part.blade} />
            <path className="rib" d={part.rib} />
          </g>
        )
      })}
    </svg>
  )
}

/** A single large frond, used to frame the edges of a scene. Points right and hangs. */
export function Frond({ tone = 2, seed = 1, droop = 120, className = '' }) {
  const part = frond({ x: 10, y: 120, angle: -14, length: 440, droop, leaflets: 34, spread: 0.3, seed })
  return (
    <svg className={`plant tone-${tone} ${className}`} viewBox="0 0 480 420" aria-hidden="true">
      <path d={part.blade} />
      <path className="rib" d={part.rib} />
    </svg>
  )
}

const BANANA = [
  // [rotation, length, width, bend, tone]
  [-58, 300, 40, -90, 1], [56, 310, 42, 95, 1], [-34, 370, 48, -70, 2],
  [36, 360, 48, 72, 2], [-10, 410, 50, -34, 3], [14, 395, 50, 44, 3],
]

/** Banana clump with torn, two-tone leaves. */
export function Banana({ seed = 1, className = '' }) {
  return (
    <svg className={`plant ${className}`} viewBox="0 0 640 460" aria-hidden="true">
      {BANANA.map(([rotate, length, width, bend, tone], i) => {
        const l = broadLeaf({ length, width, bend, tears: 5, seed: seed * 17 + i })
        return (
          <g key={i} className={`tone-${tone}`} transform={`translate(320 462) rotate(${rotate})`}>
            <path d={l.left} />
            <path className="lit" d={l.right} />
            <path className="veins" d={l.veins} />
            <path className="rib" d={l.rib} />
          </g>
        )
      })}
    </svg>
  )
}

export function Grass({ tone = 1, seed = 1, blades, min, className = '' }) {
  return (
    <svg className={`grass tone-${tone} ${className}`} viewBox="0 0 1600 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={grass({ seed, blades, min })} />
    </svg>
  )
}

/** Marigold bloom centred on (0, 0). */
export function Marigold({ r = 40 }) {
  const rings = [[r, 16, 'petal-1'], [r * 0.76, 14, 'petal-2'], [r * 0.52, 11, 'petal-1'], [r * 0.3, 8, 'petal-2']]
  return rings.map(([size, count, tone], ring) => (
    <g key={ring} className={tone}>
      {Array.from({ length: count }, (_, i) => (
        <path key={i} d={leaf(size, size * 0.24)} transform={`rotate(${(360 / count) * i + ring * 13})`} />
      ))}
    </g>
  ))
}

/** Oyster mushroom centred on its foot. */
export function Oyster({ size = 40 }) {
  const s = size / 40
  return (
    <g transform={`scale(${s})`}>
      <path className="shroom-stem" d="M-5 0Q-3 -14 -7 -22H8Q4 -12 6 0Q0 3 -5 0Z" />
      <path className="shroom-gill" d="M-22 -22Q0 -12 23 -23Q12 -15 0 -15Q-12 -15 -22 -22Z" />
      <path className="shroom-cap" d="M-23 -22Q-24 -39 -2 -40Q23 -40 24 -24Q12 -18 0 -19Q-13 -18 -23 -22Z" />
    </g>
  )
}

/** Ear of paddy growing up from (0, 0). */
export function Paddy({ height = 160, bend = 34 }) {
  const grains = Array.from({ length: 15 }, (_, i) => {
    const t = 0.5 + (i / 14) * 0.5
    const x = bend * t * t * t
    const y = -height * t + (t > 0.8 ? (t - 0.8) * 60 : 0)
    return <path key={i} className="grain" d={leaf(17, 5)} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 1 : -1) * 32 + t * 40})`} />
  })
  return (
    <g>
      <path className="stalk" d={`M0 0Q0 ${-height * 0.6} ${bend} ${-height + 12}`} />
      <path className="tone-3" d={leaf(80, 7)} transform="translate(0 -30) rotate(-32)" />
      <path className="tone-2" d={leaf(66, 6)} transform="translate(0 -14) rotate(38)" />
      {grains}
    </g>
  )
}

/** Young seedling growing up from (0, 0). */
export function Seedling({ height = 40, pair = true }) {
  const s = height / 40
  return (
    <g transform={`scale(${s})`}>
      <path className="stalk" d="M0 0Q1 -12 0 -22" />
      <path className="tone-3" d={leaf(22, 8)} transform="translate(0 -20) rotate(-52)" />
      <path className="tone-4" d={leaf(24, 8)} transform="translate(0 -20) rotate(46)" />
      {pair && <path className="tone-4" d={leaf(16, 5)} transform="translate(0 -21) rotate(-4)" />}
    </g>
  )
}

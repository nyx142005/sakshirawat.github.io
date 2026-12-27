import { leaf, rng, vine } from '../lib/botany.js'
import { Marigold, Oyster, Paddy, Palm } from './Plants.jsx'

// Every plant stands on the bottom edge of the same 200 x 400 box.
const Box = ({ children }) => (
  <svg className="specimen-svg sway" viewBox="0 0 200 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true">{children}</svg>
)
const Stem = ({ d, width = 4, at = 0 }) => (
  <path className="grow-stem" d={d} pathLength="1" style={{ strokeWidth: width, '--at': `${at}ms` }} />
)
const Leaf = ({ x, y, turn, length, width, tone, at }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path className={`unfurl tone-${tone}`} style={{ '--at': `${at}ms` }} d={leaf(length, width)} />
  </g>
)
const Bloom = ({ x, y, r, at }) => (
  <g transform={`translate(${x} ${y})`}><g className="unfurl" style={{ '--at': `${at}ms` }}><Marigold r={r} /></g></g>
)

/** Areca palm, for the weeks in Salgaon. */
export const SalgaonPalm = () => <Palm className="specimen-svg specimen-palm sway" seed={41} height={640} lean={16} />

/** Straw mushroom bed with oyster clusters. */
const straw = (() => {
  const rand = rng(5)
  return Array.from({ length: 90 }, () => {
    const x = 62 + rand() * 70
    const y = 226 + rand() * 162
    const a = rand() * Math.PI
    return `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * 16).toFixed(1)} ${(Math.sin(a) * 9).toFixed(1)}`
  }).join('')
})()
const clusters = [
  // [x, y, size, turn]
  [62, 288, 38, -26], [50, 314, 54, -16], [66, 328, 36, -6],
  [138, 262, 38, 24], [150, 286, 52, 15], [134, 300, 36, 5],
  [100, 236, 46, -16], [122, 230, 36, 16], [80, 232, 34, -30],
  [104, 352, 46, 8], [84, 360, 34, -20], [126, 358, 32, 26],
]
export const MushroomBed = () => (
  <Box>
    <rect className="straw-bag" x="54" y="216" width="92" height="184" rx="24" />
    <path className="straw-lines" d={straw} />
    <path className="straw-tie" d="M80 218Q100 208 120 218L114 200Q100 206 86 200Z" />
    {clusters.map(([x, y, size, turn], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${turn})`}>
        <g className="unfurl" style={{ '--at': `${300 + i * 80}ms` }}><Oyster size={size} /></g>
      </g>
    ))}
  </Box>
)

/** Marigold bush, for the villagers and their workshops. */
export const MarigoldBush = () => (
  <Box>
    <Stem d="M100 400Q104 290 96 158" width={5} />
    <Stem d="M101 330Q70 290 48 238" at={250} />
    <Stem d="M102 310Q136 280 154 216" at={350} />
    {[[100, 372, -66, 58, 2], [101, 364, 62, 62, 1], [102, 330, 78, 46, 3], [100, 300, -40, 44, 3], [70, 286, -96, 40, 2], [60, 262, 30, 34, 4], [130, 282, 96, 42, 2], [146, 250, -34, 36, 4], [102, 262, 46, 46, 4], [100, 230, -58, 42, 2], [98, 196, 56, 34, 3]].map(([x, y, turn, length, tone], i) => (
      <Leaf key={i} x={x} y={y} turn={turn} length={length} width={length * 0.26} tone={tone} at={300 + i * 60} />
    ))}
    <Bloom x={96} y={140} r={42} at={900} />
    <Bloom x={46} y={226} r={30} at={1050} />
    <Bloom x={156} y={204} r={33} at={1200} />
  </Box>
)

/** Two saplings with exactly twelve leaves each, for the two teams of 12. */
const saplings = [[62, 246, -6], [140, 284, 8]].map(([x, height, lean], n) => {
  const leaves = Array.from({ length: 12 }, (_, i) => {
    const pair = Math.floor(i / 2)
    const t = pair === 5 ? 1 : 0.24 + pair * 0.15
    const side = i % 2 ? 1 : -1
    return {
      x: x + lean * t * t, y: 400 - height * t, tone: 1 + ((pair + (side > 0 ? 1 : 2) + n) % 4),
      turn: side * (pair === 5 ? 18 : 66 - pair * 5), length: pair === 5 ? 50 : 60 - pair * 4, at: 300 + n * 180 + pair * 150,
    }
  })
  return { d: `M${x} 400Q${x} ${400 - height * 0.5} ${x + lean} ${400 - height}`, leaves }
})
export const TwinSaplings = () => (
  <Box>
    {saplings.map(({ d, leaves }, n) => (
      <g key={n}>
        <Stem d={d} at={n * 180} />
        {leaves.map((l, i) => <Leaf key={i} {...l} width={l.length * 0.3} />)}
      </g>
    ))}
  </Box>
)

/** One small tree carrying exactly 62 leaves of mixed shapes, for the 62 species. */
const tree = (() => {
  const trunk = vine((s) => [100 + 7 * Math.sin(s * 5), 400 - s * 322], 40)
  const branches = Array.from({ length: 8 }, (_, i) => {
    const from = trunk.at(0.3 + i * 0.085)
    const side = i % 2 ? 1 : -1
    const reach = 82 - i * 6.5
    const curve = (t) => [from.x + side * reach * t, from.y - 46 * t - 26 * t * t]
    return { ...vine(curve, 12), i, side }
  })
  const leaves = []
  const shapes = [[27, 7], [23, 10], [31, 5], [25, 8]]
  const add = (p, turn, k, at) => {
    const [length, width] = shapes[k % 4]
    leaves.push({ x: p.x, y: p.y, turn, length, width, tone: k % 9 === 4 ? 'gold' : 1 + ((k * 7) % 4), at })
  }
  branches.forEach(({ at, i, side }) => {
    for (let j = 0; j < 7; j++) {
      const t = 0.28 + j * 0.12
      const p = at(t)
      add(p, j === 6 ? side * 52 : p.angle + 90 + (j % 2 ? 1 : -1) * 54, i * 7 + j, 400 + i * 90 + j * 45)
    }
  })
  for (let j = 0; j < 6; j++) add(trunk.at(1 - Math.floor(j / 2) * 0.035), (j % 2 ? 1 : -1) * (12 + Math.floor(j / 2) * 26), 56 + j, 1250 + j * 50)
  return { trunk, branches, leaves }
})()
export const SpeciesTree = () => (
  <Box>
    <Stem d={tree.trunk.d} width={6} />
    {tree.branches.map((b) => <Stem key={b.i} d={b.d} width={2.6} at={250 + b.i * 90} />)}
    {tree.leaves.map((l, i) => <Leaf key={i} {...l} />)}
  </Box>
)

/** Paddy whose two tallest ears stand at heights of 1 and 1.27. */
export const PaddyRatio = () => (
  <Box>
    <g transform="translate(66 400)"><g className="rise-up"><Paddy height={238} bend={-34} /></g></g>
    <g transform="translate(116 400)"><g className="rise-up" style={{ '--at': '260ms' }}><Paddy height={302} bend={40} /></g></g>
    <Leaf x={66} y={400} turn={-24} length={150} width={8} tone={2} at={300} />
    <Leaf x={90} y={400} turn={4} length={176} width={8} tone={1} at={400} />
    <Leaf x={118} y={400} turn={26} length={156} width={8} tone={3} at={500} />
    <Leaf x={100} y={400} turn={-13} length={120} width={7} tone={4} at={600} />
  </Box>
)

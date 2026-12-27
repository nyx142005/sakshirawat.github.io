import { useInView } from '../lib/motion.js'
import { Banana, Grass, Palm } from '../art/Plants.jsx'
import Hills from '../art/Hills.jsx'

const House = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="laterite" d="M-70 0V-52H70V0Z" />
    <path className="plinth" d="M-80 0H80V9H-80Z" />
    <path className="tiles" d="M-92 -46L-58 -98H58L92 -46Z" />
    <path className="tile-lines" d="M-80 -63H80M-69 -80H69M-40 -98L-60 -46M-14 -98L-22 -46M14 -98L22 -46M40 -98L60 -46" />
    <path className="doorway" d="M-13 0V-36H13V0Z" />
    <path className="window" d="M-52 -34H-30V-16H-52ZM30 -34H52V-16H30Z" />
  </g>
)

/** Drawn scene for the one project without photos: a Konkan village at sunrise. */
export default function Village() {
  const [ref, inView] = useInView({ once: false, margin: '0px' })
  return (
    <div ref={ref} className={`village ${inView ? 'awake' : ''}`} aria-hidden="true">
      <div className="village-sun" />
      <svg className="birds" viewBox="0 0 120 40"><path d="M10 20q8 -9 14 0q6 -9 14 0M52 9q6 -7 11 0q5 -7 11 0M80 26q6 -7 11 0q5 -7 11 0" /></svg>
      <Hills layer="far" />
      <Hills layer="mid" />
      <Palm className="sway v-palm-a" seed={12} height={640} lean={24} />
      <Palm className="sway v-palm-b" seed={14} height={560} lean={-18} />
      <svg className="houses" viewBox="0 0 600 160" preserveAspectRatio="xMidYMax meet">
        <House x={390} y={122} s={0.72} />
        <House x={250} y={146} s={1.05} />
      </svg>
      <Banana className="sway v-banana" seed={11} />
      <Grass className="wind v-grass" tone={2} seed={13} />
    </div>
  )
}

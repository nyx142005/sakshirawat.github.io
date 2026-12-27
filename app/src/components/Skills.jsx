import { leaf } from '../lib/botany.js'
import { useInView } from '../lib/motion.js'
import { Grass, Marigold, Paddy, Seedling } from '../art/Plants.jsx'
import Reveal from './Reveal.jsx'

const FieldArt = () => (
  <svg viewBox="0 0 240 170" aria-hidden="true">
    <g transform="translate(120 134)"><Seedling height={112} /></g>
    <g transform="translate(58 136)"><Seedling height={62} /></g>
    <g transform="translate(184 138)"><Seedling height={70} /></g>
    <path className="mound" d="M0 170V138Q60 116 120 126T240 134V170Z" />
  </svg>
)
const NumbersArt = () => (
  <svg viewBox="0 0 240 170" aria-hidden="true">
    {[108, 128, 116, 146, 132].map((h, i) => (
      <g key={h} transform={`translate(${36 + i * 41} 170)`}><Paddy height={h} bend={22 + (i % 2) * 8} /></g>
    ))}
  </svg>
)
const TalkArt = () => (
  <svg viewBox="0 0 240 170" aria-hidden="true">
    <path className="stalk" d="M92 170Q94 130 88 82M158 170Q154 140 160 116" />
    <path className="tone-3" d={leaf(56, 15)} transform="translate(92 150) rotate(-62)" />
    <path className="tone-4" d={leaf(50, 14)} transform="translate(93 136) rotate(58)" />
    <path className="tone-3" d={leaf(42, 12)} transform="translate(156 156) rotate(60)" />
    <g transform="translate(88 66)"><Marigold r={48} /></g>
    <g transform="translate(160 104)"><Marigold r={31} /></g>
  </svg>
)

const packets = [
  {
    title: 'In the field', tone: 'green', art: <FieldArt />,
    skills: ['Crop production practices', 'Nursery management and propagation', 'Mushroom production', 'Agro-economic surveys', 'Regenerative agriculture'],
  },
  {
    title: 'Numbers and records', tone: 'gold', art: <NumbersArt />,
    skills: ['Cost of cultivation analysis', 'Stock and inventory records', 'MS Excel (SUM, COUNTIF, SUMIF, sorting and filtering)', 'Documentation'],
  },
  {
    title: 'Communication', tone: 'clay', art: <TalkArt />,
    skills: ['Email coordination', 'Report writing', 'Community workshops', 'Canva and content editing'],
  },
]

export default function Skills() {
  const [ref, inView] = useInView({ margin: '0px 0px -22% 0px' })
  return (
    <section id="skills" className="skills-section">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Skills</h2>
          <p>What I can bring to a team.</p>
        </Reveal>
        <div ref={ref} className={`packets ${inView ? 'in' : ''}`}>
          {packets.map(({ title, tone, art, skills }, i) => (
            <div key={title} className="packet-slot" style={{ '--i': i }}>
              <article className={`packet packet-${tone}`}>
                <div className="packet-art">{art}</div>
                <h3>{title}</h3>
                <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </article>
              <div className="stake" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
      <div className="soil" aria-hidden="true"><Grass className="wind soil-grass" tone={3} seed={21} blades={120} min={0.2} /></div>
    </section>
  )
}

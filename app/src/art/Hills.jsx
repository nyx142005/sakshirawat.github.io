import { hill } from '../lib/botany.js'

const shapes = {
  far: [hill({ base: 190, waves: [[70, 210, 0.6], [26, 74, 1.2], [9, 31]] })],
  mid: [hill({ base: 250, waves: [[62, 260, 2.4], [22, 96, 0.4]] })],
  // Rice terraces: the same slope repeated downhill, each step a little flatter.
  terraces: Array.from({ length: 8 }, (_, i) =>
    hill({ base: 300 + i * 30 + i * i * 1.6, waves: [[54 - i * 5, 300, 0.4 + i * 0.05], [13 - i, 88, i * 0.55]] }),
  ),
}

export default function Hills({ layer, className = '' }) {
  return (
    <svg className={`hills hills-${layer} ${className}`} viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {shapes[layer].map((d, i) => <path key={i} d={d} className={`step step-${i}`} />)}
    </svg>
  )
}

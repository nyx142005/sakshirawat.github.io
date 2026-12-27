import Timeline from './Timeline.jsx'

const certificates = [
  { title: 'NCC "C" Certificate', when: 'Jul 2025', detail: 'National Cadet Corps' },
  {
    title: 'Regenerative Agriculture Training Program',
    when: 'Feb 2025',
    detail: 'Mahindra Pride Classroom, Nandini Foundation',
  },
]

export default function Certifications() {
  return (
    <section id="certs">
      <h2>Certifications</h2>
      <p className="sub">Training and certificates I have completed.</p>
      <Timeline items={certificates} style={{ maxWidth: 760 }} />
    </section>
  )
}

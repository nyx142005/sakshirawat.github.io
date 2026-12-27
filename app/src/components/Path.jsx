import Timeline from './Timeline.jsx'

const work = [
  {
    title: 'Data Entry Operator, Bantom Laboratories',
    when: 'Jun to Nov 2026',
    detail:
      'Recorded 10+ outward and 5+ inward stock entries a day plus returns, built Excel reports for management, scheduled appointments by email and kept warehouse records in order.',
  },
]

const education = [
  {
    title: 'BSc (Hons) Agriculture',
    when: '2022 to 2026',
    detail:
      'Chhatrapati Shivaji College of Agriculture, affiliated to Dr. Balasaheb Sawant Konkan Krishi Vidyapeeth, Dapoli. CGPA 7.59 / 10.',
  },
]

export default function Path() {
  return (
    <section id="path">
      <h2>Path</h2>
      <div style={{ maxWidth: 760 }}>
        <div className="mono" style={{ marginBottom: 12 }}>Work</div>
        <Timeline items={work} />
        <div className="mono" style={{ margin: '28px 0 12px' }}>Education</div>
        <Timeline items={education} />
      </div>
    </section>
  )
}

const stats = [
  ['20', 'weeks of rural immersion in Salgaon'],
  ['50+', 'villagers reached through programmes and workshops'],
  ['2 × 12', 'two teams of 12 members led across modules'],
  ['100', 'mushroom beds filled across 3 batches'],
  ['1.27', 'benefit-cost ratio on the mushroom unit'],
  ['62', 'plant species grown in the nursery module'],
]

export default function FieldLog() {
  return (
    <section id="log">
      <h2>Field log</h2>
      <p className="sub">My fieldwork and college projects, in numbers.</p>
      <div className="log">
        {stats.map(([value, label]) => (
          <div key={value}><b>{value}</b><span>{label}</span></div>
        ))}
      </div>
    </section>
  )
}

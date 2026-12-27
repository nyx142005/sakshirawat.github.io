const links = [
  ['#log', 'Field log'],
  ['#work', 'Projects'],
  ['#path', 'Path'],
  ['#certs', 'Certifications'],
  ['#skills', 'Skills'],
  ['#goal', 'Goals'],
  ['#contact', 'Contact'],
]

export default function Header() {
  return (
    <header className="top">
      <span className="mono">Sakshi Rawat</span>
      <nav>
        {links.map(([href, label]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
    </header>
  )
}

export default function Timeline({ items, style }) {
  return (
    <ul className="tl" style={style}>
      {items.map(({ title, when, detail }) => (
        <li key={title}>
          <strong>{title}</strong>
          <span className="when">{when}</span>
          <small>{detail}</small>
        </li>
      ))}
    </ul>
  )
}

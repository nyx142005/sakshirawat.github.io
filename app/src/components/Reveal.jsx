import { useInView } from '../lib/motion.js'

/** Fades and lifts its children in the first time they scroll into view. */
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, style, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'in' : ''} ${className}`}
      style={{ ...style, '--delay': `${delay}ms` }}
      {...rest}
    />
  )
}

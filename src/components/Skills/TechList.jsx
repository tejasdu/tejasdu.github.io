import { renderTechIcon } from './TechIcons'

export default function TechList({ items, label }) {
  return (
    <ul className="tech-list" aria-label={label}>
      {items.map(item => (
        <li key={item}>
          <span className="tech-icon" aria-hidden="true">{renderTechIcon(item)}</span>
          {item}
        </li>
      ))}
    </ul>
  )
}

import TechList from './TechList'

export default function NarrowSkills({ skillsData }) {
  return (
    <div className="entry-list">
      {skillsData.categories.map(category => (
        <section key={category.name} className="portfolio-entry skills-entry">
          <h2>{category.name}</h2>
          <TechList items={category.skills} />
        </section>
      ))}
    </div>
  )
}

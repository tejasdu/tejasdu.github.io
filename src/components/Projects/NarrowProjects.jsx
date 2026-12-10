import { ArrowUpRight, ChevronDown } from 'lucide-react'
import TechList from '../Skills/TechList'

export default function NarrowProjects({ projects }) {
  return (
    <div className="entry-list">
      {projects.map(project => {
        const links = [
          { label: 'Live app', url: project.liveUrl },
          { label: 'GitHub', url: project.githubUrl },
          { label: 'Devpost', url: project.devpostUrl },
        ].filter(({ url }) => url && url !== '#')

        return (
          <article key={project.id} className="portfolio-entry project-entry">
            <p className="entry-meta">{project.category}</p>
            <div className="entry-content">
              <h2>{project.title}</h2>
              <p>{project.tagline}</p>
              <ul className="entry-bullets">
                {project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
              </ul>
              <TechList items={project.techStack} label="Project technologies" />

              {(links.length > 0 || project.deepDive) && (
                <div className="project-actions">
                  {links.map(({ label, url }) => (
                    <a key={label} className="inline-link" href={url} target="_blank" rel="noreferrer">
                      {label} <ArrowUpRight aria-hidden="true" size={13} />
                    </a>
                  ))}

                  {project.deepDive && (
                    <details className="project-disclosure">
                      <summary>Architecture & design <ChevronDown aria-hidden="true" size={15} /></summary>
                      <div className="project-detail">
                        <div className="detail-grid">
                          <div><h3>Bottleneck</h3><p>{project.deepDive.problem}</p></div>
                          <div><h3>Solution</h3><p>{project.deepDive.solution}</p></div>
                        </div>
                        <h3>Pipeline topology</h3>
                        <pre tabIndex={0} aria-label={`${project.title} pipeline topology`}>{project.deepDive.architecture}</pre>
                      </div>
                    </details>
                  )}
                </div>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}

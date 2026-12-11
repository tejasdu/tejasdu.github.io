import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import './projects.css'

function Preview({ project: { preview, title } }) {
  return (
    <a className="project-preview" href={preview.src} target="_blank" rel="noreferrer"
      aria-label={`Open full-size screenshot of ${title}`}>
      <img {...preview} loading="lazy" />
    </a>
  )

}

function Architecture({ project }) {
  const [open, setOpen] = useState(false)
  const panelId = `${project.id}-details`
  return (
    <div className="project-folder">
      <button type="button" aria-expanded={open} aria-controls={panelId}
        onClick={() => setOpen(!open)}>
        architecture &amp; design
        <ChevronDown aria-hidden="true" size={16} />
      </button>
      <div id={panelId} className="project-drawer" inert={!open}>
        <div className="project-clip">
          <div className="project-details">
            {project.details.map(text => <p key={text}>{text}</p>)}
            <figure className="project-diagram">
              <figcaption>
                <span>// {project.diagramTitle}</span>
                <span>End-to-end data flow</span>
              </figcaption>
              {project.diagramImage ? (
                <a href={project.diagramImage} target="_blank" rel="noreferrer">
                  <img src={project.diagramImage} alt={project.diagramAlt} width="350" height="360" />
                </a>
              ) : (
                <pre tabIndex={0} aria-label={project.diagramTitle}>{project.diagram}</pre>
              )}
            </figure>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function NarrowProjects({ projects }) {
  return projects.map(project => {
    const links = [
      ['Live demo', project.liveUrl],
      ['Source code', project.githubUrl],
      ['Devpost', project.devpostUrl],
      ['Showcase', project.showcaseUrl],
    ].filter(([, url]) => url && url !== '#')

    return (
      <article key={project.id} className="project-entry" aria-labelledby={project.id}>
        <div className={project.preview ? "project-split" : undefined}>
          <div className="project-intro">
            <header>
              <p className="project-meta">{project.category}</p>
              <h2 id={project.id}>{project.title}</h2>
            </header>
            <p className="project-purpose">{project.tagline}</p>
            <p className="project-meta">{project.techStack.join(' · ')}</p>
            {links.length > 0 && (
              <div className="project-links">
                {links.map(([label, url]) => (
                  <a href={url} key={url} target="_blank" rel="noreferrer">
                    {label} <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                ))}
              </div>
            )}
          </div>
          {project.preview && <Preview project={project} />}
        </div>
        <Architecture project={project} />
      </article>
    )
  })
}

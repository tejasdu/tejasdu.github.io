import { ArrowUpRight } from 'lucide-react'
import TechList from '../Skills/TechList'

export default function TimelineExperience({ experiences }) {
  return (
    <div className="entry-list">
      {experiences.map(exp => {
        const Heading = exp.companyUrl ? 'a' : 'div'
        const linkProps = exp.companyUrl ? { href: exp.companyUrl, target: '_blank', rel: 'noreferrer' } : {}

        return (
          <article key={exp.id} className="portfolio-entry experience-entry">
            <div className="entry-meta">
              <span>{exp.period}</span>
              <span>{exp.location}</span>
            </div>
            <div className="entry-content">
              <Heading className="experience-heading" {...linkProps}>
                {exp.logo && (
                  <img
                    className={`company-logo ${exp.logoBg || ''}`}
                    src={exp.logo}
                    alt=""
                    width="36"
                    height="36"
                    style={{ objectPosition: exp.logoFit === 'cover-left' ? 'left' : undefined }}
                  />
                )}
                <div>
                  <h2>{exp.role}</h2>
                  <p className="company-link">
                    {exp.company} {exp.companyUrl && <ArrowUpRight aria-hidden="true" size={13} />}
                  </p>
                </div>
              </Heading>
              <ul className="entry-bullets">
                {exp.achievements.map(item => <li key={item}>{item}</li>)}
              </ul>
              <TechList items={exp.techStack} label="Technologies used" />
            </div>
          </article>
        )
      })}
    </div>
  )
}

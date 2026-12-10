import { useRef, useState } from 'react'
import TimelineExperience from '../Experience/TimelineExperience'
import NarrowProjects from '../Projects/NarrowProjects'
import EducationSection from '../Education/EducationSection'
import NarrowSkills from '../Skills/NarrowSkills'

export default function SharedWindow({ portfolioData }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef([])
  const { experiences, projects, education, skills } = portfolioData
  const tabs = [
    { id: 'experience', label: 'Experience', content: <TimelineExperience experiences={experiences} /> },
    { id: 'projects', label: 'Projects', content: <NarrowProjects projects={projects} /> },
    { id: 'education', label: 'Education', content: <EducationSection education={education} /> },
    { id: 'skills', label: 'Skills', content: <NarrowSkills skillsData={skills} /> },
  ]

  function handleTabKey(event, index) {
    let nextIndex

    switch (event.key) {
      case 'ArrowLeft': nextIndex = (index - 1 + tabs.length) % tabs.length; break
      case 'ArrowRight': nextIndex = (index + 1) % tabs.length; break
      case 'Home': nextIndex = 0; break
      case 'End': nextIndex = tabs.length - 1; break
      default: return
    }

    event.preventDefault()
    setActiveIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section className="portfolio-work" id="work" tabIndex={-1} aria-label="Portfolio sections">
      <div className="portfolio-tabs" role="tablist" aria-label="Portfolio sections">
        {tabs.map(({ id, label }, index) => (
          <button
            key={id}
            ref={element => { tabRefs.current[index] = element }}
            type="button"
            id={`tab-${id}`}
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls={`panel-${id}`}
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={event => handleTabKey(event, index)}
          >
            {label}
          </button>
        ))}
      </div>

      {tabs.map(({ id, content }, index) => (
        <div
          className="portfolio-panel"
          key={id}
          id={`panel-${id}`}
          role="tabpanel"
          aria-labelledby={`tab-${id}`}
          tabIndex={0}
          hidden={activeIndex !== index}
        >
          {content}
        </div>
      ))}
    </section>
  )
}

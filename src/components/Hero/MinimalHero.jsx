import { useState } from 'react'
import { ArrowUpRight, Check, Copy, MapPin } from 'lucide-react'

const school = 'University of Michigan'

export default function MinimalHero({ personal }) {
  const [copyState, setCopyState] = useState('idle')
  const [beforeSchool, afterSchool] = personal.extendedBio.split(school)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.socials.email)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  return (
    <section className="portfolio-hero" aria-labelledby="portfolio-name" data-enter>
      <div className="hero-identity">
        <img className="hero-portrait" src={personal.avatar} alt="" width="108" height="112" />
        <div className="hero-name-block">
          <h1 id="portfolio-name">{personal.name}</h1>
          <p className="hero-location"><MapPin size={14} aria-hidden="true" /> Ann Arbor, MI</p>
        </div>
        <p className="hero-focus">
          <strong>Focus</strong> Real-time backend systems, event-driven pipelines, technical scoping, solutions engineering
        </p>
      </div>

      <div className="hero-intro">
        <div className="hero-bio">
          <p>{personal.shortBio}</p>
          <p>{beforeSchool}<strong>{school}</strong>{afterSchool}</p>
          <p>Outside of work, I love exploring new cuisines, reading science fiction, and watching F1.</p>
        </div>
        <div className="hero-actions" role="group" aria-label="Contact and profiles">
          <a className="resume-link" href={personal.socials.resume} target="_blank" rel="noreferrer">
            View résumé <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a className="inline-link" href={personal.socials.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="inline-link" href={personal.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <button className="inline-link" type="button" onClick={copyEmail}>
            {copyState === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copyState === 'copied' ? 'Email copied' : 'Copy email'}
          </button>
        </div>
        <div className="copy-feedback" role="status">
          {copyState === 'error' && (
            <span>Copy unavailable. <a href={`mailto:${personal.socials.email}`}>{personal.socials.email}</a></span>
          )}
          {copyState === 'copied' && <span className="sr-only">Email address copied to clipboard.</span>}
        </div>
      </div>
    </section>
  )
}

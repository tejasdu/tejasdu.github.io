import React from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function TimelineExperience({ experiences }) {
  const companies = new Map()
  for (const experience of experiences) {
    if (!companies.has(experience.company)) companies.set(experience.company, [])
    companies.get(experience.company).push(experience)
  }

  return (
    <div className="divide-y divide-zinc-800/80 space-y-8 text-left">
      {Array.from(companies.values(), roles => {
        const employer = roles[0]
        return (
          <article key={employer.company} className="pt-8 first:pt-0 group">
            <header className="mb-4 flex items-center gap-3">
              {employer.logo ? (
                <div className={`size-7 sm:size-8 rounded-lg overflow-hidden shrink-0 border border-zinc-800 shadow-sm flex items-center justify-center ${employer.logoBg || 'bg-zinc-900'} group-hover:border-zinc-700 transition-colors`}>
                  <img
                    src={employer.logo}
                    alt={`${employer.company} logo`}
                    className={`w-full h-full ${
                      employer.logoFit === 'cover-left'
                        ? 'object-cover object-left'
                        : 'object-cover'
                    }`}
                  />
                </div>
              ) : (
                <div className="size-7 sm:size-8 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center font-mono text-xs text-zinc-300 shrink-0 select-none">
                  {employer.company.charAt(0)}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h3 className="flex items-center gap-2 text-base sm:text-lg font-medium text-white leading-snug">
                  {employer.company}
                </h3>
                {employer.formerName && (
                  <p className="mt-0.5 text-xs text-zinc-400">
                    (prev. {employer.formerName})
                  </p>
                )}
              </div>

              {employer.companyUrl && (
                <a
                  href={employer.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-white transition-colors p-1"
                  aria-label={`Visit ${employer.company}`}
                >
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </header>

            <ol className="relative space-y-6 before:absolute before:left-3 before:top-3 before:bottom-0 before:w-px before:bg-zinc-800">
              {roles.map(role => (
                <li key={role.id} className="relative pl-9">
                  <span aria-hidden="true" className="absolute left-2 top-2 size-2 rounded-full bg-zinc-400 group-hover:bg-white" />
                  <h4 className="mb-1 text-base font-medium text-white">{role.role}</h4>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-400 font-mono">
                    <span>{role.location}</span>
                    <span className="h-3.5 w-px bg-zinc-800" />
                    <time>{role.period}</time>
                  </div>
                  <p className="pt-3 text-xs sm:text-sm leading-relaxed text-zinc-300">
                    {role.summary}
                  </p>
                  <ul className="flex flex-wrap gap-x-1.5 gap-y-1 pt-2.5" aria-label="Skills and technologies used">
                    {role.techStack.map(tech => (
                      <li key={tech} className="rounded bg-zinc-900/70 px-1.5 py-0.5 font-mono text-[11px] leading-snug text-zinc-400">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </article>
        )
      })}
    </div>
  )
}

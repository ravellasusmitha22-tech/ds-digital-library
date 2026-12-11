import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/platform'
import { Page } from '../components/ui'

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced']

export default function Projects() {
  const [level, setLevel] = useState('All')

  const list = useMemo(
    () => (level === 'All' ? projects : projects.filter((p) => p.level === level)),
    [level],
  )

  return (
    <Page
      n="06"
      eyebrow="Portfolio"
      title="Projects"
      intro="Eight scoped builds that map onto the syllabus and onto a hiring conversation. Each one names the deliverable, not just the idea."
      aside={
        <p className="mt-4 text-[14.5px] leading-relaxed">
          Pick one per month and finish it. A finished small project beats five abandoned ambitious
          ones.
        </p>
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLevel(item)}
              className={`cursor-pointer border px-3 py-2 font-mono text-[13px] uppercase tracking-[0.1em] transition-colors ${
                level === item
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line text-muted hover:border-line-strong hover:text-ink'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="label">
          {list.length} of {projects.length} projects
        </span>
      </div>

      <div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-2">
        {list.map((project) => (
          <article key={project.id} className="flex flex-col bg-paper p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="label">{project.domain}</span>
                <h2 className="mt-2 font-heading text-lg font-bold uppercase leading-snug">
                  {project.title}
                </h2>
              </div>
              <span className="shrink-0 font-heading text-2xl font-bold text-muted">
                {String(project.id.replace('p', '')).padStart(2, '0')}
              </span>
            </div>

            <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{project.summary}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-4 border-l border-line pl-3">
              <div className="label">Deliverable</div>
              <p className="mt-1 text-[14.5px] leading-relaxed">{project.deliverable}</p>
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 [margin-top:1.25rem]">
              <span className="font-mono text-[13.5px] uppercase tracking-[0.1em] text-muted">
                {project.level} · {project.status}
              </span>
              <Link
                to="/skills"
                className="font-mono text-[13.5px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
              >
                Skills needed ↗
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 grid gap-6 border border-line p-6 sm:grid-cols-3">
        {[
          ['01', 'Scope it small', 'One dataset, one model, one page. Add features only after it runs.'],
          ['02', 'Write it down', 'A README with the question, the data and the result is half the interview.'],
          ['03', 'Ship it', 'A deployed link beats a screenshot, even if the traffic is only you.'],
        ].map(([n, title, body]) => (
          <div key={n}>
            <span className="font-mono text-[13px] text-accent">{n}</span>
            <h3 className="mt-2 font-heading text-base font-bold uppercase">{title}</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
    </Page>
  )
}

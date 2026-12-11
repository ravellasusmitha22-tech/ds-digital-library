import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { Page, SectionHead } from '../components/ui'
import ProfileModal from '../components/ProfileModal'

const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

export default function About() {
  const { profile } = useStore()
  const [editing, setEditing] = useState(false)

  return (
    <Page
      n="10"
      eyebrow="Colophon"
      title="About"
      intro="Who keeps this library, what it is for, and how the site is put together."
      aside={
        <button type="button" onClick={() => setEditing(true)} className="btn btn-outline btn-sm mt-4">
          Edit profile
        </button>
      }
    >
      <section className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden border border-ink font-heading text-3xl font-bold">
            {profile.photo ? (
              <img src={profile.photo} alt="" className="h-full w-full object-cover" />
            ) : (
              initials(profile.name)
            )}
          </div>
          <h2 className="mt-5 font-heading text-2xl font-bold uppercase leading-tight">
            {profile.name}
          </h2>
          <p className="mt-1 font-mono text-[14.5px] uppercase tracking-[0.12em] text-muted">
            {profile.roll}
          </p>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {[
              ['Programme', profile.program],
              ['Department', profile.dept],
              ['Semester', profile.semester],
              ['Year', profile.year],
              ['Phone', profile.phone || '—'],
              ['Faculty', profile.faculty],
              ['University', profile.university],
            ].map(([label, value]) => (
              <div key={label} className="py-2.5">
                <dt className="label">{label}</dt>
                <dd className="mt-0.5 text-[16.5px] leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-8">
          <div className="label border-b border-line pb-2">Statement</div>
          <p className="mt-4 text-[19px] leading-[1.8]">{profile.bio}</p>
          <p className="mt-4 text-[17.5px] leading-[1.8] text-muted">
            The library is organised around one rule: every artifact should be usable later. Lecture
            notes stay editable, labs keep their reference implementation, and each project names the
            deliverable instead of stopping at an idea.
          </p>

          <div className="mt-8">
            <div className="label border-b border-line pb-2">Focus</div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                'Statistics & inference',
                'Feature engineering',
                'Supervised learning',
                'Cloud architecture',
                'Containers & Kubernetes',
                'Data storytelling',
                'Python tooling',
              ].map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="label border-b border-line pb-2">Find me</div>
            <ul className="mt-1">
              {[
                ['LinkedIn', profile.linkedin],
                ['GitHub', profile.github],
                ['Instagram', profile.instagram],
                ['Email', profile.email ? `mailto:${profile.email}` : ''],
              ].map(([label, href]) => (
                <li key={label} className="border-b border-line">
                  <a
                    href={href || '#'}
                    target={href && !href.startsWith('mailto') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex items-center justify-between py-3 transition-colors hover:text-accent"
                  >
                    <span className="text-[17px]">{label}</span>
                    <span className="max-w-[60%] truncate font-mono text-[14.5px] text-muted">
                      {href?.replace(/^mailto:/, '') || '—'}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <SectionHead title="Education" note="Timeline" />
        <ol className="mt-6">
          {[
            {
              period: '2024 — 2028',
              title: 'B.Tech, Computer Science & Engineering (Data Science)',
              org: profile.university,
              note: 'Coursework in data science, cloud computing, databases and machine learning; lab record maintained on this site.',
            },
            {
              period: '2022 — 2024',
              title: 'Intermediate — MPC',
              org: 'Board of Intermediate Education, Andhra Pradesh',
              note: 'Mathematics, physics and chemistry. Where the statistics habit started.',
            },
            {
              period: '2022',
              title: 'Secondary School Certificate',
              org: 'Board of Secondary Education, Andhra Pradesh',
              note: 'First exposure to programming and to spreadsheets doing more than arithmetic.',
            },
          ].map((item) => (
            <li key={item.title} className="grid gap-2 border-b border-line py-5 md:grid-cols-12">
              <div className="font-mono text-[14.5px] uppercase tracking-[0.12em] text-muted md:col-span-2">
                {item.period}
              </div>
              <div className="md:col-span-6">
                <h3 className="text-[18px] font-medium leading-snug">{item.title}</h3>
                <p className="mt-0.5 text-[16px] text-muted">{item.org}</p>
              </div>
              <p className="text-[16px] leading-relaxed text-muted md:col-span-4">{item.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <SectionHead title="How this site works" note="Local-first" />
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            [
              '01',
              'Nothing leaves the browser',
              'Progress, notes and your profile live in localStorage. There is no account, no server write and no analytics script.',
            ],
            [
              '02',
              'Python without an install',
              'The playground loads CPython compiled to WebAssembly (Pyodide) and pulls NumPy, pandas and scikit-learn only when your code imports them.',
            ],
            [
              '03',
              'Built to print and export',
              'The ID card prints from the browser. Notes are plain text, so they paste straight into a report or a viva answer sheet.',
            ],
          ].map(([n, title, body]) => (
            <div key={n} className="border-t border-ink pt-4">
              <span className="font-mono text-[14.5px] text-accent">{n}</span>
              <h3 className="mt-2 font-heading text-base font-bold uppercase leading-snug">{title}</h3>
              <p className="mt-2 text-[16.5px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-line px-5 py-4">
          <p className="text-[16px] text-muted">
            React 18 · Vite · Tailwind CSS v4 · Pyodide · js-yaml
          </p>
          <Link to="/playground" className="btn btn-outline btn-sm">
            Try the playground
          </Link>
        </div>
      </section>

      <ProfileModal open={editing} onClose={() => setEditing(false)} />
    </Page>
  )
}

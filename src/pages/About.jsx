import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { Page, SectionHead } from '../components/ui'
import ProfileModal from '../components/ProfileModal'

const resume = {
  objective:
    'B.Tech Data Science student at Mohan Babu University with foundational knowledge in Python, SQL, data science, web development and data analytics. Seeking an internship or entry-level opportunity to apply technical, analytical and problem-solving skills while continuing to develop professionally in the IT industry.',
  education: [
    {
      period: '3rd year',
      title: 'B.Tech — Data Science',
      org: 'Mohan Babu University, Tirupati',
      note: 'Currently pursuing.',
    },
    {
      period: '2024',
      title: 'Intermediate',
      org: 'Narayana Junior College',
      note: 'Completed in 2024.',
    },
    {
      period: '2022',
      title: 'Schooling',
      org: "St. Ann's E.M. School, Krosur",
      note: 'Completed in 2022.',
    },
  ],
  skills: [
    ['Programming', ['Python', 'Java']],
    ['Database', ['SQL', 'MySQL']],
    ['Data & analytics', ['Data Science Fundamentals', 'Data Analysis', 'Excel', 'Power BI']],
    ['Web development', ['HTML', 'CSS', 'JavaScript', 'PHP']],
    ['Soft skills', ['Communication', 'Presentation', 'Teamwork', 'Problem solving', 'Quick learning', 'Creativity']],
  ],
  projects: [
    {
      name: 'Multi-Agent AI Reasoning & Verification Engine',
      tag: 'Hackathon project',
      points: [
        'Developed a web-based solution focused on AI reasoning, verification and reliable decision-making.',
        'Designed and built the project website with a hackathon team.',
        'Implemented the required features and presented the working solution.',
      ],
    },
    {
      name: 'SkillSwap Platform',
      tag: 'Software engineering mini project',
      points: [
        'Developed a web platform where users share, discover and exchange skills.',
        'Implemented user authentication, skill management, dashboard, feedback and rating features.',
        'Used PHP, MySQL, HTML, CSS and JavaScript for development and database integration.',
      ],
    },
  ],
  activities: [
    'Participated in a hackathon on the Multi-Agent AI Reasoning & Verification Engine theme and built a working website with a team.',
    'Participated in an AWS Introduction to Cloud Computing program hosted at Mohan Babu University.',
  ],
  certifications: [
    'Python and SQL learning',
    'Data Science Fundamentals',
    'Web Development',
    'AWS / cloud computing exposure through a university program',
  ],
}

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

      <section className="mt-14" id="resume">
        <SectionHead title="Resume" note="One page" />

        <div className="mt-6 border-y border-line py-5">
          <div className="label">Career objective</div>
          <p className="mt-2 text-[19px] leading-[1.8]">{resume.objective}</p>
        </div>

        <div className="mt-8">
          <div className="label border-b border-line pb-2">Education</div>
          <ol className="mt-1">
            {resume.education.map((item) => (
              <li key={item.title} className="grid gap-2 border-b border-line py-4 md:grid-cols-12">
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
        </div>

        <div className="mt-8">
          <div className="label border-b border-line pb-2">Technical skills</div>
          <dl className="mt-1 divide-y divide-line">
            {resume.skills.map(([group, items]) => (
              <div key={group} className="grid gap-2 py-3.5 md:grid-cols-12">
                <dt className="text-[16.5px] font-medium md:col-span-3">{group}</dt>
                <dd className="flex flex-wrap gap-1.5 md:col-span-9">
                  {items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8">
          <div className="label border-b border-line pb-2">Projects</div>
          <div className="mt-1 divide-y divide-line">
            {resume.projects.map((project) => (
              <article key={project.name} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[18px] font-medium leading-snug">{project.name}</h3>
                  <span className="font-mono text-[14px] uppercase tracking-[0.12em] text-muted">
                    {project.tag}
                  </span>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[16.5px] leading-relaxed text-muted">
                      <span aria-hidden="true" className="text-accent">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <div className="label border-b border-line pb-2">Hackathons & activities</div>
            <ul className="mt-1">
              {resume.activities.map((item) => (
                <li key={item} className="flex gap-2.5 border-b border-line py-3 text-[16.5px] leading-relaxed">
                  <span aria-hidden="true" className="text-accent">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label border-b border-line pb-2">Certifications & learning</div>
            <ul className="mt-1">
              {resume.certifications.map((item) => (
                <li key={item} className="flex gap-2.5 border-b border-line py-3 text-[16.5px] leading-relaxed">
                  <span aria-hidden="true" className="text-accent">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border border-line px-5 py-4">
          <div className="label">Contact</div>
          <p className="mt-1 text-[17px] leading-relaxed">
            {profile.phone || '6281417043'} · ravellasusmitha22@gmail.com ·{' '}
            <a
              href="https://linkedin.com/in/sushmitha-ravella-12064a404/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-line underline-offset-4 hover:text-accent"
            >
              linkedin.com/in/sushmitha-ravella
            </a>{' '}
            ·{' '}
            <a
              href={profile.github || 'https://github.com/ravellasusmitha22-tech'}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-line underline-offset-4 hover:text-accent"
            >
              github.com/ravellasusmitha22-tech
            </a>
          </p>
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

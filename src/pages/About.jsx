import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  FileText,
  FolderKanban,
  GraduationCap,
  Pencil,
  Phone,
  Printer,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Trophy,
  UserRound,
  Wrench,
} from 'lucide-react'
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

const HOW_IT_WORKS = [
  [
    ShieldCheck,
    'Nothing leaves the browser',
    'Progress, notes and your profile live in localStorage. There is no account, no server write and no analytics script.',
  ],
  [
    Terminal,
    'Python without an install',
    'The playground loads CPython compiled to WebAssembly (Pyodide) and pulls NumPy, pandas and scikit-learn only when your code imports them.',
  ],
  [
    Printer,
    'Built to print and export',
    'The ID card prints from the browser. Notes are plain text, so they paste straight into a report or a viva answer sheet.',
  ],
]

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
      icon={UserRound}
      eyebrow="Colophon"
      title="About"
      intro="Who keeps this library, what it is for, and how the site is put together."
      aside={
        <button type="button" onClick={() => setEditing(true)} className="btn btn-outline btn-sm mt-4">
          <Pencil className="h-4 w-4" aria-hidden="true" />
          Edit profile
        </button>
      }
    >
      <section className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="panel self-start rounded-3xl p-6 md:col-span-4 md:p-7">
          <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border border-line-strong bg-surface font-heading text-[36px] font-bold">
            {profile.photo ? (
              <img src={profile.photo} alt="" className="h-full w-full object-cover" />
            ) : (
              initials(profile.name)
            )}
          </div>
          <h2 className="mt-5 font-heading text-[30px] font-bold leading-tight tracking-[-0.02em]">
            {profile.name}
          </h2>
          <p className="mt-1.5 font-mono text-[16px] uppercase tracking-[0.1em] text-muted">
            {profile.roll}
          </p>
          <dl className="mt-6 divide-y divide-line border-t border-line">
            {[
              ['Programme', profile.program],
              ['Department', profile.dept],
              ['Semester', profile.semester],
              ['Year', profile.year],
              ['Phone', profile.phone || '—'],
              ['Faculty', profile.faculty],
              ['University', profile.university],
            ].map(([label, value]) => (
              <div key={label} className="py-3">
                <dt className="label">{label}</dt>
                <dd className="mt-0.5 text-[18px] leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="panel rounded-3xl p-6 md:col-span-8 md:p-8">
          <div className="label flex items-center gap-2.5 border-b border-line pb-2.5">
            <UserRound className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
            Statement
          </div>
          <p className="mt-4 text-[21px] leading-[1.8]">{profile.bio}</p>
          <p className="mt-4 text-[19px] leading-[1.8] text-muted">
            The library is organised around one rule: every artifact should be usable later. Lecture
            notes stay editable, labs keep their reference implementation, and each project names the
            deliverable instead of stopping at an idea.
          </p>

          <div className="mt-8">
            <div className="label flex items-center gap-2.5 border-b border-line pb-2.5">
              <Target className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              Focus
            </div>
            <div className="mt-3.5 flex flex-wrap gap-2">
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
            <div className="label flex items-center gap-2.5 border-b border-line pb-2.5">
              <Send className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              Find me
            </div>
            <ul className="mt-1">
              {[
                ['LinkedIn', profile.linkedin],
                ['GitHub', profile.github],
                ['Instagram', profile.instagram],
                ['Email', profile.email ? `mailto:${profile.email}` : ''],
              ].map(([label, href]) => (
                <li key={label} className="border-b border-line last:border-0">
                  <a
                    href={href || '#'}
                    target={href && !href.startsWith('mailto') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-accent"
                  >
                    <span className="text-[18px] font-medium">{label}</span>
                    <span className="max-w-[60%] truncate font-mono text-[16px] text-muted">
                      {href?.replace(/^mailto:/, '') || '—'}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-16" id="resume">
        <SectionHead icon={FileText} title="Resume" note="One page" />

        <div className="panel mt-6 space-y-10 rounded-3xl p-6 md:p-8">
          <div>
            <div className="label flex items-center gap-2.5">
              <Target className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              Career objective
            </div>
            <p className="mt-2.5 text-[20px] leading-[1.8]">{resume.objective}</p>
          </div>

          <div>
            <div className="label flex items-center gap-2.5 border-b border-line pb-2.5">
              <GraduationCap className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              Education
            </div>
            <ol>
              {resume.education.map((item) => (
                <li key={item.title} className="grid gap-2 border-b border-line py-4 last:border-0 md:grid-cols-12">
                  <div className="font-mono text-[16px] uppercase tracking-[0.1em] text-muted md:col-span-2">
                    {item.period}
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="text-[20px] font-semibold leading-snug">{item.title}</h3>
                    <p className="mt-0.5 text-[18px] text-muted">{item.org}</p>
                  </div>
                  <p className="text-[18px] leading-relaxed text-muted md:col-span-4">{item.note}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="label flex items-center gap-2.5 border-b border-line pb-2.5">
              <Wrench className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              Technical skills
            </div>
            <dl className="divide-y divide-line">
              {resume.skills.map(([group, items]) => (
                <div key={group} className="grid gap-2 py-4 md:grid-cols-12">
                  <dt className="text-[18px] font-semibold md:col-span-3">{group}</dt>
                  <dd className="flex flex-wrap gap-2 md:col-span-9">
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

          <div>
            <div className="label flex items-center gap-2.5 border-b border-line pb-2.5">
              <FolderKanban className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              Projects
            </div>
            <div className="divide-y divide-line">
              {resume.projects.map((project) => (
                <article key={project.name} className="py-5 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[20px] font-semibold leading-snug">{project.name}</h3>
                    <span className="font-mono text-[15px] uppercase tracking-[0.1em] text-muted">
                      {project.tag}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {project.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[18px] leading-relaxed text-muted">
                        <span aria-hidden="true" className="text-accent">
                          •
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <div className="label flex items-center gap-2.5 border-b border-line pb-2.5">
                <Trophy className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
                Hackathons &amp; activities
              </div>
              <ul>
                {resume.activities.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-line py-3.5 text-[18px] leading-relaxed last:border-0">
                    <span aria-hidden="true" className="text-accent">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="label flex items-center gap-2.5 border-b border-line pb-2.5">
                <BadgeCheck className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
                Certifications &amp; learning
              </div>
              <ul>
                {resume.certifications.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-line py-3.5 text-[18px] leading-relaxed last:border-0">
                    <span aria-hidden="true" className="text-accent">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface/40 p-5">
            <div className="label flex items-center gap-2.5">
              <Phone className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              Contact
            </div>
            <p className="mt-2 text-[18px] leading-relaxed">
              {profile.phone || '6281417043'} · ravellasusmitha22@gmail.com ·{' '}
              <a
                href="https://linkedin.com/in/sushmitha-ravella-12064a404/"
                target="_blank"
                rel="noreferrer"
                className="font-medium underline decoration-line-strong underline-offset-4 hover:text-accent"
              >
                linkedin.com/in/sushmitha-ravella
              </a>{' '}
              ·{' '}
              <a
                href={profile.github || 'https://github.com/ravellasusmitha22-tech'}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline decoration-line-strong underline-offset-4 hover:text-accent"
              >
                github.com/ravellasusmitha22-tech
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <SectionHead icon={GraduationCap} title="Education" note="Timeline" />
        <ol className="panel mt-6 divide-y divide-line rounded-3xl px-6">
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
            <li key={item.title} className="grid gap-2 py-5 md:grid-cols-12">
              <div className="font-mono text-[16px] uppercase tracking-[0.1em] text-muted md:col-span-2">
                {item.period}
              </div>
              <div className="md:col-span-6">
                <h3 className="text-[20px] font-semibold leading-snug">{item.title}</h3>
                <p className="mt-0.5 text-[18px] text-muted">{item.org}</p>
              </div>
              <p className="text-[18px] leading-relaxed text-muted md:col-span-4">{item.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <SectionHead icon={Sparkles} title="How this site works" note="Local-first" />
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {HOW_IT_WORKS.map(([Icon, title, body]) => (
            <div key={title} className="panel rounded-3xl p-6">
              <span className="icon-tile-sm">
                <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-[24px] font-bold leading-snug tracking-[-0.015em]">
                {title}
              </h3>
              <p className="mt-2 text-[18px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>

        <div className="panel mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-5">
          <p className="text-[18px] text-muted">React 18 · Vite · Tailwind CSS v4 · Pyodide · js-yaml</p>
          <Link to="/playground" className="btn btn-outline btn-sm">
            Try the playground
          </Link>
        </div>
      </section>

      <ProfileModal open={editing} onClose={() => setEditing(false)} />
    </Page>
  )
}

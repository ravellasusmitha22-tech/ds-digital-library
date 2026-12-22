import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Cloud,
  FlaskConical,
  IdCard,
  Pencil,
  Sparkles,
  Target,
  Terminal,
  Trophy,
  UserRound,
  Wrench,
} from 'lucide-react'
import { useStore } from '../lib/store'
import { subjects, totalParts } from '../data/curriculum'
import { careers, challenges, hackathons } from '../data/platform'
import { Progress, SectionHead } from '../components/ui'
import ProfileModal from '../components/ProfileModal'

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

const SUBJECT_ICONS = { ds: BookOpen, cloud: Cloud }

const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

export default function Home() {
  const { profile, isDone, subjectProgress, overall, solved, targetRole } = useStore()
  const [editing, setEditing] = useState(false)

  const doneCount = subjects.reduce(
    (n, s) =>
      n + s.modules.filter((m) => isDone(m.id)).length + s.labs.filter((l) => isDone(l.id)).length,
    0,
  )
  const totalCount = subjects.reduce((n, s) => n + s.modules.length + s.labs.length, 0)
  const role = careers.find((c) => c.title === targetRole)
  const nextHack =
    hackathons
      .filter((h) => (role ? h.roles.includes(role.title) : true))
      .sort((a, b) => new Date(a.date) - new Date(b.date))[0] || hackathons[0]

  return (
    <>
      <section className="border-b border-line">
        <div className="wrap page-enter grid gap-10 py-10 md:grid-cols-12 md:py-16">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3.5">
              <span className="icon-tile-sm h-10 w-10">
                <Sparkles className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="label">Student command centre</span>
            </div>
            <h1 className="display mt-6 text-[clamp(2.5rem,5.2vw,3.75rem)]">
              {profile.name}
              <span className="text-gold">.</span>
            </h1>
            <p className="mt-4 font-mono text-[17px] uppercase tracking-[0.18em] text-muted">
              Digital library · Lab hub · Semester {profile.semester}
            </p>
            <p className="mt-6 max-w-xl text-[20px] leading-relaxed text-muted">
              One workspace for the whole semester: {subjects.length} subjects, ten lecture modules,
              sixteen lab experiments and a Python runtime that works without installing anything.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/playground" className="btn btn-solid">
                <Terminal className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                Launch Python playground
              </Link>
              <Link to="/labs" className="btn btn-outline">
                <FlaskConical className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                Open lab directory
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="label">Target role</span>
              <span className="font-mono text-[17px] uppercase tracking-[0.1em]">
                {role ? role.title : 'Not selected yet'}
              </span>
              <Link to="/careers" className="label link-underline hover:text-ink">
                {role ? 'Change' : 'Choose one'} ↗
              </Link>
            </div>
          </div>

          <aside className="md:col-span-5">
            <div className="panel rounded-3xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4">
                <span className="flex items-center gap-2.5">
                  <UserRound className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
                  <span className="label">Student record</span>
                </span>
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="btn btn-outline btn-sm"
                >
                  <Pencil className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  Edit photo &amp; details
                </button>
              </div>
              <div className="flex items-center gap-4 border-b border-line px-6 py-5">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gold/50 bg-surface font-heading text-[22px] font-bold">
                  {profile.photo ? (
                    <img src={profile.photo} alt="Profile photo" className="h-full w-full object-cover" />
                  ) : (
                    initials(profile.name) || 'RS'
                  )}
                </span>
                <div className="min-w-0">
                  <div className="text-[18px] font-semibold leading-snug">{profile.name}</div>
                  <div className="font-mono text-[15px] text-muted">{profile.roll}</div>
                  <p className="mt-1 text-[16px] leading-snug text-muted">Saved in this browser.</p>
                </div>
              </div>
              <dl className="divide-y divide-line">
                {[
                  ['Programme', profile.program],
                  ['Section', profile.section],
                  ['Year', profile.year],
                  ['Phone', profile.phone || 'Not set'],
                  ['Faculty', profile.faculty],
                ].map(([term, value]) => (
                  <div key={term} className="flex items-baseline justify-between gap-4 px-6 py-3">
                    <dt className="label shrink-0">{term}</dt>
                    <dd className="text-right text-[18px] leading-snug">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-line px-6 py-5">
                <div className="flex items-end justify-between">
                  <span className="label">Overall progress</span>
                  <span className="font-heading text-[30px] font-bold leading-none tabular-nums">
                    {overall}%
                  </span>
                </div>
                <Progress value={overall} className="mt-3" tone="accent" />
                <p className="mt-2 text-[18px] text-muted">
                  {doneCount} of {totalCount} modules and labs complete · saved in this browser
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Link to="/id" className="label link-underline inline-flex items-center gap-2 hover:text-ink">
                <IdCard className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                View ID card ↗
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="wrap py-8 md:py-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Modules', String(subjects.length * 5), 'Lecture notes, editable'],
              ['Lab experiments', '16', `${totalParts} graded parts`],
              ['Challenges', `${solved.length}/12`, 'Python · SQL · Java · Go'],
              ['Coverage', `${overall}%`, 'Across both subjects'],
            ].map(([label, value, note]) => (
              <div key={label} className="panel px-6 py-6">
                <div className="label">{label}</div>
                <div className="mt-2 font-heading text-[36px] font-bold leading-none tabular-nums">
                  {value}
                </div>
                <div className="mt-2 text-[18px] leading-snug text-muted">{note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap py-12 md:py-16">
        <section>
          <SectionHead
            icon={BookOpen}
            title="Continue"
            note="Two enrolled subjects"
            action={
              <Link to="/subjects" className="label link-underline inline-flex items-center gap-1.5 hover:text-ink">
                All subjects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {subjects.map((subject) => {
              const p = subjectProgress(subject)
              const SubjectIcon = SUBJECT_ICONS[subject.id] || BookOpen
              return (
                <Link
                  key={subject.id}
                  to="/modules"
                  className="panel panel-hover group flex flex-col rounded-3xl p-6 md:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="icon-tile-sm">
                        <SubjectIcon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <div>
                        <div className="label">{subject.code}</div>
                        <h3 className="mt-1 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em] transition-colors group-hover:text-accent">
                          {subject.name}
                        </h3>
                      </div>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-all duration-200 group-hover:border-accent group-hover:bg-accent/10 group-hover:text-accent">
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="label mt-4">
                    {subject.modules.length} modules · {subject.labs.length} labs · {subject.credits} credits
                  </div>
                  <div className="mt-5 space-y-4 border-t border-line pt-5">
                    <div>
                      <div className="flex items-baseline justify-between">
                        <span className="label">
                          Modules {p.moduleDone}/{subject.modules.length}
                        </span>
                        <span className="font-mono text-[16px] tabular-nums text-muted">{p.modulePct}%</span>
                      </div>
                      <Progress value={p.modulePct} className="mt-2" />
                    </div>
                    <div>
                      <div className="flex items-baseline justify-between">
                        <span className="label">
                          Labs {p.labDone}/{subject.labs.length}
                        </span>
                        <span className="font-mono text-[16px] tabular-nums text-muted">{p.labPct}%</span>
                      </div>
                      <Progress value={p.labPct} className="mt-2" tone="accent" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="mt-16">
          <SectionHead icon={Wrench} title="Tools" note="No install required" />
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="panel panel-hover flex flex-col rounded-3xl p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <span className="icon-tile-sm h-10 w-10">
                    <Terminal className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="label">Python</span>
                </span>
                <span className="chip">WebAssembly</span>
              </div>
              <h3 className="mt-5 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">
                Pyodide playground
              </h3>
              <p className="mt-3 text-[19px] leading-relaxed text-muted">
                Run real Python in the browser tab. NumPy, pandas, matplotlib and scikit-learn are
                fetched the first time your code needs them.
              </p>
              <ul className="mt-4 space-y-1.5 text-[18px] text-muted">
                <li>— NumPy, pandas, SciPy</li>
                <li>— Matplotlib figures rendered inline</li>
                <li>— Scikit-learn models and metrics</li>
              </ul>
              <div className="mt-auto pt-6">
                <Link to="/playground" className="btn btn-outline btn-sm">
                  Open playground
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="panel panel-hover flex flex-col rounded-3xl p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <span className="icon-tile-sm h-10 w-10">
                    <Cloud className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="label">Cloud</span>
                </span>
                <span className="chip">YAML</span>
              </div>
              <h3 className="mt-5 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">
                Manifest sandbox
              </h3>
              <p className="mt-3 text-[19px] leading-relaxed text-muted">
                Validate Kubernetes, Compose and GitHub Actions manifests, then read the parsed
                document as JSON with errors pinned to a line.
              </p>
              <ul className="mt-4 space-y-1.5 text-[18px] text-muted">
                <li>— Kubernetes Deployment &amp; Service</li>
                <li>— Docker Compose stack</li>
                <li>— GitHub Actions workflow</li>
              </ul>
              <div className="mt-auto pt-6">
                <Link to="/playground?tab=yaml" className="btn btn-outline btn-sm">
                  Open sandbox
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="panel flex flex-col rounded-3xl p-6 md:p-7">
            <div className="flex items-center gap-3">
              <span className="icon-tile-sm h-10 w-10">
                <Target className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="label">Career goal</span>
            </div>
            {role ? (
              <>
                <h3 className="mt-4 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">
                  {role.title}
                </h3>
                <p className="mt-1 font-mono text-[16px] uppercase tracking-[0.1em] text-muted">
                  {role.salary}
                </p>
                <p className="mt-3 text-[19px] leading-relaxed text-muted">{role.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {role.skills.slice(0, 4).map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-6">
                  <Link to="/careers" className="btn btn-outline btn-sm">
                    View six-month plan
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h3 className="mt-4 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">
                  Pick a target role
                </h3>
                <p className="mt-3 text-[19px] leading-relaxed text-muted">
                  Choosing a role personalises hackathon recommendations and unlocks a six-month
                  roadmap with milestones.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {careers.map((career) => (
                    <span key={career.id} className="chip">
                      {career.title}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-6">
                  <Link to="/careers" className="btn btn-solid btn-sm">
                    Choose a role
                  </Link>
                </div>
              </>
            )}
          </div>

          <div className="panel flex flex-col rounded-3xl p-6 md:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-3">
                <span className="icon-tile-sm h-10 w-10">
                  <Trophy className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="label">Next hackathon</span>
              </span>
              <span className="chip">{nextHack.mode}</span>
            </div>
            <h3 className="mt-4 font-heading text-[26px] font-bold leading-tight tracking-[-0.02em]">
              {nextHack.name}
            </h3>
            <p className="mt-1 font-mono text-[16px] uppercase tracking-[0.1em] text-muted">
              {nextHack.org}
            </p>
            <p className="mt-3 text-[19px] leading-relaxed text-muted">{nextHack.blurb}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4">
              <div>
                <dt className="label">Starts</dt>
                <dd className="mt-1 text-[18px]">{fmtDate(nextHack.date)}</dd>
              </div>
              <div>
                <dt className="label">Prize</dt>
                <dd className="mt-1 text-[18px]">{nextHack.prize}</dd>
              </div>
            </dl>
            <div className="mt-auto pt-6">
              <Link to="/hackathons" className="btn btn-outline btn-sm">
                All hackathons
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <SectionHead
            icon={Target}
            title="Practice"
            note="SkillLearn"
            action={
              <Link to="/skills" className="label link-underline inline-flex items-center gap-1.5 hover:text-ink">
                Open SkillLearn
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ['Challenges solved', `${solved.length} / ${challenges.length}`, 'Across four languages'],
              ['Skills in flight', '6', 'Of 20 on the roadmap'],
              ['Strongest track', 'Python', '42% mastery'],
            ].map(([label, value, note]) => (
              <div key={label} className="panel rounded-3xl px-6 py-6">
                <div className="label">{label}</div>
                <div className="mt-2 font-heading text-[30px] font-bold leading-tight">{value}</div>
                <div className="mt-1 text-[18px] text-muted">{note}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ProfileModal open={editing} onClose={() => setEditing(false)} />
    </>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { subjects, totalParts } from '../data/curriculum'
import { careers, challenges, hackathons } from '../data/platform'
import { Progress, SectionHead } from '../components/ui'
import ProfileModal from '../components/ProfileModal'

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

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
        <div className="wrap grid gap-10 py-10 md:grid-cols-12 md:py-16">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              <span className="label">Student command centre</span>
            </div>
            <h1 className="display mt-6 text-[clamp(2.9rem,7.4vw,5.4rem)]">
              Data
              <br />
              Science<span className="text-gold">.</span>
            </h1>
            <p className="mt-4 font-mono text-[15px] uppercase tracking-[0.22em] text-muted">
              Digital library · Lab hub · Semester {profile.semester}
            </p>
            <p className="mt-6 max-w-xl text-[19px] leading-relaxed text-muted">
              One workspace for the whole semester: {subjects.length} subjects, ten lecture modules,
              sixteen lab experiments and a Python runtime that works without installing anything.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/playground" className="btn btn-solid">
                Launch Python playground
              </Link>
              <Link to="/labs" className="btn btn-outline">
                Open lab directory
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="label">Target role</span>
              <span className="font-mono text-[15.5px] uppercase tracking-[0.12em]">
                {role ? role.title : 'Not selected yet'}
              </span>
              <Link to="/careers" className="label link-underline hover:text-ink">
                {role ? 'Change' : 'Choose one'} ↗
              </Link>
            </div>
          </div>

          <aside className="md:col-span-5">
            <div className="border border-line">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <span className="label">Student record</span>
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="label cursor-pointer transition-colors hover:text-ink"
                >
                  Edit
                </button>
              </div>
              <dl className="divide-y divide-line">
                {[
                  ['Name', profile.name],
                  ['Roll no', profile.roll],
                  ['Programme', profile.program],
                  ['Section', profile.section],
                  ['Year', profile.year],
                  ['Phone', profile.phone || 'Not set'],
                  ['Faculty', profile.faculty],
                ].map(([term, value]) => (
                  <div key={term} className="flex items-baseline justify-between gap-4 px-5 py-3">
                    <dt className="label shrink-0">{term}</dt>
                    <dd className="text-right text-[16.5px] leading-snug">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-line px-5 py-4">
                <div className="flex items-end justify-between">
                  <span className="label">Overall progress</span>
                  <span className="font-heading text-2xl font-bold leading-none tabular-nums">
                    {overall}%
                  </span>
                </div>
                <Progress value={overall} className="mt-3" tone="accent" />
                <p className="mt-2 text-[16px] text-muted">
                  {doneCount} of {totalCount} modules and labs complete · saved in this browser
                </p>
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <Link to="/id" className="label link-underline hover:text-ink">
                View ID card ↗
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="wrap">
          <div className="grid grid-cols-2 divide-x divide-line md:grid-cols-4">
            {[
              ['Modules', String(subjects.length * 5).padStart(2, '0'), 'Lecture notes, editable'],
              ['Lab experiments', '16', `${totalParts} graded parts`],
              ['Challenges', `${solved.length}/12`, 'Python · SQL · Java · Go'],
              ['Coverage', `${overall}%`, 'Across both subjects'],
            ].map(([label, value, note]) => (
              <div key={label} className="px-5 py-6 md:py-7 [&:nth-child(odd)]:pl-0 md:[&:nth-child(odd)]:pl-0">
                <div className="label">{label}</div>
                <div className="mt-2 font-heading text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold leading-none tabular-nums">
                  {value}
                </div>
                <div className="mt-2 text-[16px] leading-snug text-muted">{note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap py-12 md:py-16">
        <section>
          <SectionHead
            title="Continue"
            note="Two enrolled subjects"
            action={
              <Link to="/subjects" className="label link-underline hover:text-ink">
                All subjects ↗
              </Link>
            }
          />
          <div>
            {subjects.map((subject) => {
              const p = subjectProgress(subject)
              return (
                <Link
                  key={subject.id}
                  to="/modules"
                  className="group grid items-center gap-x-6 gap-y-4 border-b border-line py-5 transition-colors md:grid-cols-12"
                >
                  <div className="font-mono text-[14.5px] uppercase tracking-[0.12em] text-muted md:col-span-2">
                    {subject.code}
                  </div>
                  <div className="md:col-span-4">
                    <div className="font-heading text-xl font-bold uppercase transition-colors group-hover:text-accent">
                      {subject.name}
                    </div>
                    <div className="label mt-1">
                      {subject.modules.length} modules · {subject.labs.length} labs · {subject.credits} credits
                    </div>
                  </div>
                  <div className="md:col-span-5">
                    <div className="flex items-baseline justify-between">
                      <span className="label">
                        Modules {p.moduleDone}/{subject.modules.length}
                      </span>
                      <span className="font-mono text-[14.5px] tabular-nums text-muted">{p.modulePct}%</span>
                    </div>
                    <Progress value={p.modulePct} className="mt-1.5" />
                    <div className="mt-2.5 flex items-baseline justify-between">
                      <span className="label">
                        Labs {p.labDone}/{subject.labs.length}
                      </span>
                      <span className="font-mono text-[14.5px] tabular-nums text-muted">{p.labPct}%</span>
                    </div>
                    <Progress value={p.labPct} className="mt-1.5" tone="accent" />
                  </div>
                  <div className="flex justify-end md:col-span-1">
                    <span className="font-mono text-[16px] text-muted transition-colors group-hover:text-ink">
                      →
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="mt-14">
          <SectionHead title="Tools" note="No install required" />
          <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-2">
            <div className="bg-paper p-6">
              <div className="flex items-center justify-between">
                <span className="label">01 / Python</span>
                <span className="chip">WebAssembly</span>
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold uppercase">Pyodide playground</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-muted">
                Run real Python in the browser tab. NumPy, pandas, matplotlib and scikit-learn are
                fetched the first time your code needs them.
              </p>
              <ul className="mt-4 space-y-1.5 text-[16.5px] text-muted">
                <li>— NumPy, pandas, SciPy</li>
                <li>— Matplotlib figures rendered inline</li>
                <li>— Scikit-learn models and metrics</li>
              </ul>
              <Link to="/playground" className="btn btn-outline btn-sm mt-5">
                Open playground
              </Link>
            </div>
            <div className="bg-paper p-6">
              <div className="flex items-center justify-between">
                <span className="label">02 / Cloud</span>
                <span className="chip">YAML</span>
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold uppercase">Manifest sandbox</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-muted">
                Validate Kubernetes, Compose and GitHub Actions manifests, then read the parsed
                document as JSON with errors pinned to a line.
              </p>
              <ul className="mt-4 space-y-1.5 text-[16.5px] text-muted">
                <li>— Kubernetes Deployment &amp; Service</li>
                <li>— Docker Compose stack</li>
                <li>— GitHub Actions workflow</li>
              </ul>
              <Link to="/playground?tab=yaml" className="btn btn-outline btn-sm mt-5">
                Open sandbox
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="border border-line p-6">
            <div className="label">Career goal</div>
            {role ? (
              <>
                <h3 className="mt-3 font-heading text-2xl font-bold uppercase">{role.title}</h3>
                <p className="mt-1 font-mono text-[14.5px] uppercase tracking-[0.12em] text-muted">
                  {role.salary}
                </p>
                <p className="mt-3 text-[17px] leading-relaxed text-muted">{role.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {role.skills.slice(0, 4).map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
                <Link to="/careers" className="btn btn-outline btn-sm mt-5">
                  View six-month plan
                </Link>
              </>
            ) : (
              <>
                <h3 className="mt-3 font-heading text-2xl font-bold uppercase">Pick a target role</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-muted">
                  Choosing a role personalises hackathon recommendations and unlocks a six-month
                  roadmap with milestones.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {careers.map((career) => (
                    <span key={career.id} className="chip">
                      {career.title}
                    </span>
                  ))}
                </div>
                <Link to="/careers" className="btn btn-solid btn-sm mt-5">
                  Choose a role
                </Link>
              </>
            )}
          </div>

          <div className="border border-line p-6">
            <div className="flex items-center justify-between">
              <span className="label">Next hackathon</span>
              <span className="chip">{nextHack.mode}</span>
            </div>
            <h3 className="mt-3 font-heading text-xl font-bold uppercase leading-tight">
              {nextHack.name}
            </h3>
            <p className="mt-1 font-mono text-[14.5px] uppercase tracking-[0.12em] text-muted">
              {nextHack.org}
            </p>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">{nextHack.blurb}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4">
              <div>
                <dt className="label">Starts</dt>
                <dd className="mt-1 text-[16.5px]">{fmtDate(nextHack.date)}</dd>
              </div>
              <div>
                <dt className="label">Prize</dt>
                <dd className="mt-1 text-[16.5px]">{nextHack.prize}</dd>
              </div>
            </dl>
            <Link to="/hackathons" className="btn btn-outline btn-sm mt-5">
              All hackathons
            </Link>
          </div>
        </section>

        <section className="mt-14">
          <SectionHead
            title="Practice"
            note="SkillLearn"
            action={
              <Link to="/skills" className="label link-underline hover:text-ink">
                Open SkillLearn ↗
              </Link>
            }
          />
          <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-3">
            {[
              ['Challenges solved', `${solved.length} / ${challenges.length}`, 'Across four languages'],
              ['Skills in flight', '06', 'Of 20 on the roadmap'],
              ['Strongest track', 'Python', '42% mastery'],
            ].map(([label, value, note]) => (
              <div key={label} className="bg-paper px-5 py-6">
                <div className="label">{label}</div>
                <div className="mt-2 font-heading text-2xl font-bold">{value}</div>
                <div className="mt-1 text-[16px] text-muted">{note}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ProfileModal open={editing} onClose={() => setEditing(false)} />
    </>
  )
}

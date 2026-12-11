import { useMemo, useState } from 'react'
import { useStore } from '../lib/store'
import { challenges, roadmapSkills } from '../data/platform'
import { Chip, Page, Progress, SectionHead } from '../components/ui'

const LANGUAGES = ['Python', 'SQL', 'Java', 'Go']

export default function Skills() {
  const { solved, learned, toggleSolved, toggleLearned } = useStore()
  const [langFilter, setLangFilter] = useState('All')

  const list = useMemo(
    () => (langFilter === 'All' ? challenges : challenges.filter((c) => c.lang === langFilter)),
    [langFilter],
  )

  const mastery = Math.round(
    ((solved.length + learned.length) / (challenges.length + roadmapSkills.length)) * 100,
  )

  const languages = LANGUAGES.map((lang) => {
    const all = challenges.filter((c) => c.lang === lang)
    const count = all.filter((c) => solved.includes(c.id)).length
    return { lang, count, total: all.length, pct: Math.round((count / all.length) * 100) }
  })

  const tracks = [...new Set(roadmapSkills.map((skill) => skill.track))]

  return (
    <Page
      n="07"
      eyebrow="SkillLearn"
      title="Skills"
      intro="Language practice and a twenty-item roadmap for the next two semesters. Mark what you have actually finished — the percentages are deliberately unforgiving."
      aside={
        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <span className="label">Overall mastery</span>
            <span className="font-heading text-xl font-bold tabular-nums">{mastery}%</span>
          </div>
          <Progress value={mastery} className="mt-2" tone="accent" />
          <p className="mt-2 text-[14.5px] text-muted">
            {solved.length + learned.length} of {challenges.length + roadmapSkills.length} checkpoints
          </p>
        </div>
      }
    >
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Challenges solved', `${solved.length} / ${challenges.length}`, 'Python · SQL · Java · Go'],
          ['Skills tracked', `${learned.length} / ${roadmapSkills.length}`, 'Across four tracks'],
          ['Mastery', `${mastery}%`, 'Challenges plus roadmap'],
          ['Languages', '04', 'Practice tracks open'],
        ].map(([label, value, note]) => (
          <div key={label} className="bg-paper px-5 py-6">
            <div className="label">{label}</div>
            <div className="mt-2 font-heading text-2xl font-bold tabular-nums">{value}</div>
            <div className="mt-1 text-[14.5px] text-muted">{note}</div>
          </div>
        ))}
      </div>

      <section className="mt-12">
        <SectionHead title="Language tracks" note="Where the gaps are" />
        <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {languages.map((item) => (
            <div key={item.lang}>
              <div className="flex items-baseline justify-between">
                <span className="font-heading text-base font-bold uppercase">{item.lang}</span>
                <span className="font-mono text-[13px] tabular-nums text-muted">
                  {item.count}/{item.total} · {item.pct}%
                </span>
              </div>
              <Progress value={item.pct} className="mt-2" tone={item.pct >= 50 ? 'ink' : 'accent'} />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHead
          title="Challenges"
          note="Small, finishable"
          action={
            <div className="flex flex-wrap gap-2">
              {['All', ...LANGUAGES].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLangFilter(lang)}
                  className={`cursor-pointer border px-2.5 py-1.5 font-mono text-[13px] uppercase tracking-[0.1em] transition-colors ${
                    langFilter === lang
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line text-muted hover:border-line-strong hover:text-ink'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          }
        />

        <div>
          {list.map((challenge) => {
            const isSolved = solved.includes(challenge.id)
            return (
              <div
                key={challenge.id}
                className="grid gap-x-6 gap-y-2 border-b border-line py-4 md:grid-cols-12 md:items-center"
              >
                <div className="flex items-center gap-2 md:col-span-2">
                  <Chip>{challenge.lang}</Chip>
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-muted">
                    {challenge.level}
                  </span>
                </div>
                <div className="md:col-span-7">
                  <h3 className={`text-[16px] font-medium ${isSolved ? 'text-muted line-through' : ''}`}>
                    {challenge.title}
                  </h3>
                  <p className="mt-0.5 text-[14.5px] leading-relaxed text-muted">{challenge.prompt}</p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <button
                    type="button"
                    onClick={() => toggleSolved(challenge.id)}
                    className={`cursor-pointer border px-3 py-2 font-mono text-[13px] uppercase tracking-[0.1em] transition-colors ${
                      isSolved
                        ? 'border-accent bg-accent text-accent-ink'
                        : 'border-line text-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {isSolved ? 'Solved ✓' : 'Mark solved'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mt-12">
        <SectionHead title="Roadmap" note={`${roadmapSkills.length} skills`} />
        <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((track) => (
            <div key={track}>
              <div className="label border-b border-line pb-2">{track}</div>
              <ul>
                {roadmapSkills
                  .filter((skill) => skill.track === track)
                  .map((skill) => {
                    const known = learned.includes(skill.id)
                    return (
                      <li key={skill.id}>
                        <button
                          type="button"
                          onClick={() => toggleLearned(skill.id)}
                          aria-pressed={known}
                          className="flex w-full cursor-pointer items-center gap-2.5 border-b border-line py-2 text-left"
                        >
                          <span
                            className={`flex h-[16px] w-[16px] shrink-0 items-center justify-center border text-[11.5px] transition-colors ${
                              known
                                ? 'border-accent bg-accent text-accent-ink'
                                : 'border-line-strong hover:border-ink'
                            }`}
                          >
                            {known ? '✓' : ''}
                          </span>
                          <span
                            className={`text-[14.5px] leading-snug ${
                              known ? 'text-muted line-through' : ''
                            }`}
                          >
                            {skill.name}
                          </span>
                        </button>
                      </li>
                    )
                  })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Page>
  )
}

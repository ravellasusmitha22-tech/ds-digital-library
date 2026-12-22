import { useMemo, useState } from 'react'
import { BrainCircuit, Check, Code2, Map, Swords, Target, TrendingUp } from 'lucide-react'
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
      icon={BrainCircuit}
      eyebrow="SkillLearn"
      title="Skills"
      intro="Language practice and a twenty-item roadmap for the next two semesters. Mark what you have actually finished — the percentages are deliberately unforgiving."
      aside={
        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <span className="label">Overall mastery</span>
            <span className="font-heading text-[26px] font-bold tabular-nums">{mastery}%</span>
          </div>
          <Progress value={mastery} className="mt-2" tone="accent" />
          <p className="mt-2 text-[18px] text-muted">
            {solved.length + learned.length} of {challenges.length + roadmapSkills.length} checkpoints
          </p>
        </div>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [Target, 'Challenges solved', `${solved.length} / ${challenges.length}`, 'Python · SQL · Java · Go'],
          [BrainCircuit, 'Skills tracked', `${learned.length} / ${roadmapSkills.length}`, 'Across four tracks'],
          [TrendingUp, 'Mastery', `${mastery}%`, 'Challenges plus roadmap'],
          [Code2, 'Languages', '4', 'Practice tracks open'],
        ].map(([Icon, label, value, note]) => (
          <div key={label} className="panel rounded-3xl px-6 py-6">
            <div className="flex items-center gap-2.5">
              <Icon className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              <span className="label">{label}</span>
            </div>
            <div className="mt-3 font-heading text-[32px] font-bold leading-none tabular-nums">{value}</div>
            <div className="mt-2 text-[18px] text-muted">{note}</div>
          </div>
        ))}
      </div>

      <section className="mt-14">
        <SectionHead icon={Code2} title="Language tracks" note="Where the gaps are" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {languages.map((item) => (
            <div key={item.lang} className="panel rounded-2xl p-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-heading text-[24px] font-bold tracking-[-0.015em]">{item.lang}</span>
                <span className="font-mono text-[16px] tabular-nums text-muted">
                  {item.count}/{item.total} · {item.pct}%
                </span>
              </div>
              <Progress value={item.pct} className="mt-3" tone={item.pct >= 50 ? 'ink' : 'accent'} />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHead
          icon={Swords}
          title="Challenges"
          note="Small, finishable"
          action={
            <div className="flex flex-wrap gap-2">
              {['All', ...LANGUAGES].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLangFilter(lang)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[16px] font-medium transition-colors ${
                    langFilter === lang
                      ? 'border-transparent bg-ink text-paper'
                      : 'border-line bg-card text-muted hover:border-line-strong hover:text-ink'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          }
        />

        <div className="panel mt-6 divide-y divide-line overflow-hidden rounded-3xl">
          {list.map((challenge) => {
            const isSolved = solved.includes(challenge.id)
            return (
              <div
                key={challenge.id}
                className="grid gap-x-6 gap-y-3 px-5 py-5 md:grid-cols-12 md:items-center md:px-6"
              >
                <div className="flex items-center gap-2.5 md:col-span-2">
                  <Chip>{challenge.lang}</Chip>
                  <span className="font-mono text-[15px] uppercase tracking-[0.08em] text-muted">
                    {challenge.level}
                  </span>
                </div>
                <div className="md:col-span-7">
                  <h3
                    className={`text-[19px] font-medium leading-snug ${
                      isSolved ? 'text-muted line-through' : ''
                    }`}
                  >
                    {challenge.title}
                  </h3>
                  <p className="mt-1 text-[18px] leading-relaxed text-muted">{challenge.prompt}</p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <button
                    type="button"
                    onClick={() => toggleSolved(challenge.id)}
                    className={`cursor-pointer rounded-xl border px-4 py-2.5 text-[16.5px] font-medium transition-colors ${
                      isSolved
                        ? 'border-accent bg-accent text-accent-ink'
                        : 'border-line bg-card text-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {isSolved ? (
                      <span className="inline-flex items-center gap-1.5">
                        Solved
                        <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    ) : (
                      'Mark solved'
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mt-14">
        <SectionHead icon={Map} title="Roadmap" note={`${roadmapSkills.length} skills`} />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((track) => (
            <div key={track} className="panel rounded-2xl p-5">
              <div className="label border-b border-line pb-2.5">{track}</div>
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
                          className="flex w-full cursor-pointer items-center gap-3 border-b border-line py-2.5 text-left last:border-0"
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                              known
                                ? 'border-accent bg-accent text-accent-ink'
                                : 'border-line-strong bg-card hover:border-accent'
                            }`}
                          >
                            {known && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
                          </span>
                          <span
                            className={`text-[18px] leading-snug ${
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

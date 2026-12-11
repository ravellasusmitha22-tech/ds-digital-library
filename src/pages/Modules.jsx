import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { subjects } from '../data/curriculum'
import { Chip, DoneButton, Page, Progress, Tabs } from '../components/ui'

export default function Modules() {
  const { done, notes, toggleDone, setNote, subjectProgress } = useStore()
  const [subjectId, setSubjectId] = useState('ds')
  const [activeId, setActiveId] = useState(subjects[0].modules[0].id)
  const [draft, setDraft] = useState(null)
  const [editing, setEditing] = useState(false)
  const [savedAt, setSavedAt] = useState(null)

  const subject = subjects.find((s) => s.id === subjectId)
  const active = subject.modules.find((m) => m.id === activeId) || subject.modules[0]
  const progress = subjectProgress(subject)
  const noteText = draft ?? notes[active.id] ?? active.notes
  const isCustomised = Object.prototype.hasOwnProperty.call(notes, active.id)

  const selectModule = (id) => {
    setActiveId(id)
    setDraft(null)
    setEditing(false)
  }

  const selectSubject = (id) => {
    setSubjectId(id)
    const next = subjects.find((s) => s.id === id)
    setActiveId(next.modules[0].id)
    setDraft(null)
    setEditing(false)
  }

  const saveNote = () => {
    setNote(active.id, draft ?? noteText)
    setEditing(false)
    setDraft(null)
    setSavedAt(Date.now())
    setTimeout(() => setSavedAt(null), 2000)
  }

  return (
    <Page
      n="02"
      eyebrow="Lecture notes"
      title="Modules"
      intro="Five modules per subject, each with a lecture outline and a note body you can rewrite in place. Notes save to this browser as you go."
      aside={
        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <span className="label">{subject.name} progress</span>
            <span className="font-mono text-[15.5px] tabular-nums">{progress.pct}%</span>
          </div>
          <Progress value={progress.pct} className="mt-2" tone="accent" />
        </div>
      }
    >
      <Tabs
        tabs={subjects.map((s) => ({
          id: s.id,
          label: s.name,
          count: `${s.modules.length}M / ${s.labs.length}L`,
        }))}
        value={subjectId}
        onChange={selectSubject}
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="label mb-3">Contents</div>
          <ol className="border-t border-line">
            {subject.modules.map((module) => {
              const isActive = module.id === active.id
              return (
                <li key={module.id} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => selectModule(module.id)}
                    className={`flex w-full cursor-pointer items-start gap-3 px-3 py-4 text-left transition-colors ${
                      isActive ? 'bg-surface text-ink shadow-[inset_2px_0_0_var(--gold)]' : 'hover:bg-surface/60'
                    }`}
                  >
                    <span
                      className={`font-mono text-[14.5px] leading-5 ${
                        isActive ? 'text-accent' : 'text-muted'
                      }`}
                    >
                      {String(module.n).padStart(2, '0')}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[17px] font-medium leading-snug">{module.title}</span>
                      <span
                        className={`mt-1.5 block font-mono text-[14.5px] uppercase tracking-[0.1em] ${
                          'text-muted'
                        }`}
                      >
                        {module.lectures} lectures · {module.hours}h
                      </span>
                    </span>
                    {done[module.id] && (
                      <span className={isActive ? 'text-accent' : 'text-accent'}>✓</span>
                    )}
                  </button>
                </li>
              )
            })}
          </ol>
          <div className="mt-4 flex items-center justify-between">
            <span className="label">
              {progress.moduleDone}/{subject.modules.length} complete
            </span>
            <Link to="/labs" className="label link-underline hover:text-ink">
              Labs ↗
            </Link>
          </div>
        </div>

        <article className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="accent">Module {String(active.n).padStart(2, '0')}</Chip>
            <Chip>{active.lectures} lectures</Chip>
            <Chip>{active.hours} hours</Chip>
            <Chip>
              {subject.name} · {subject.code}
            </Chip>
          </div>

          <h2 className="display mt-5 text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.14]">{active.title}</h2>
          <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-muted">{active.summary}</p>

          <div className="mt-6 border-l-2 border-accent pl-4">
            <div className="label">Learning outcome</div>
            <p className="mt-1 text-[17px] leading-relaxed">{active.outcome}</p>
          </div>

          <div className="mt-8">
            <div className="label border-b border-line pb-2">Syllabus coverage</div>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {active.topics.map((topic, index) => (
                <li key={topic} className="flex items-start gap-3 border-b border-line py-2.5">
                  <span className="font-mono text-[14.5px] text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[16.5px] leading-snug">{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-2">
              <div className="flex items-baseline gap-2">
                <span className="label">Notes</span>
                {isCustomised && <Chip tone="accent">Edited</Chip>}
                {savedAt && <span className="label text-accent">Saved ✓</span>}
              </div>
              <div className="flex items-center gap-3">
                {editing ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(null)
                        setEditing(false)
                      }}
                      className="label cursor-pointer hover:text-ink"
                    >
                      Cancel
                    </button>
                    <button type="button" onClick={saveNote} className="btn btn-solid btn-sm">
                      Save note
                    </button>
                  </>
                ) : (
                  <>
                    {isCustomised && (
                      <button
                        type="button"
                        onClick={() => {
                          setNote(active.id, active.notes)
                          setDraft(null)
                        }}
                        className="label cursor-pointer hover:text-ink"
                      >
                        Restore original
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(noteText)
                        setEditing(true)
                      }}
                      className="btn btn-outline btn-sm"
                    >
                      Edit note
                    </button>
                  </>
                )}
              </div>
            </div>

            {editing ? (
              <textarea
                value={noteText}
                onChange={(event) => setDraft(event.target.value)}
                className="mt-4 min-h-[320px] w-full resize-y border border-line bg-surface/40 p-4 text-[17px] leading-[1.75] outline-none focus:border-ink"
                aria-label="Module notes"
              />
            ) : (
              <div className="mt-4 space-y-3 text-[18px] leading-[1.8]">
                {noteText.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <DoneButton
              done={Boolean(done[active.id])}
              onClick={() => toggleDone(active.id)}
              label="Mark module complete"
            />
            <div className="flex items-center gap-4">
              <span className="label">
                {active.n} / {subject.modules.length}
              </span>
              <button
                type="button"
                disabled={active.n === 1}
                onClick={() => selectModule(subject.modules[active.n - 2].id)}
                className="label cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 hover:text-ink"
              >
                ← Previous
              </button>
              <button
                type="button"
                disabled={active.n === subject.modules.length}
                onClick={() => selectModule(subject.modules[active.n].id)}
                className="label cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 hover:text-ink"
              >
                Next →
              </button>
            </div>
          </div>
        </article>
      </div>
    </Page>
  )
}

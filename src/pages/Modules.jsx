import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookMarked,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Layers,
  Lightbulb,
  ListChecks,
  PenLine,
  RotateCcw,
} from 'lucide-react'
import { useStore } from '../lib/store'
import { subjects } from '../data/curriculum'
import { Chip, DoneButton, Page, Progress, Tabs } from '../components/ui'
import { ModuleIcon } from '../lib/icons'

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
      icon={Layers}
      eyebrow="Lecture notes"
      title="Modules"
      intro="Five modules per subject, each with a lecture outline and a note body you can rewrite in place. Notes save to this browser as you go."
      aside={
        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <span className="label">{subject.name} progress</span>
            <span className="font-mono text-[17px] tabular-nums">{progress.pct}%</span>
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
          <div className="panel rounded-3xl p-3 lg:sticky lg:top-24">
            <div className="label flex items-center gap-2.5 px-3 pb-2 pt-2">
              <ListChecks className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              Contents
            </div>
            <ol>
              {subject.modules.map((module) => {
                const isActive = module.id === active.id
                return (
                  <li key={module.id}>
                    <button
                      type="button"
                      onClick={() => selectModule(module.id)}
                      className={`flex w-full cursor-pointer items-start gap-3.5 rounded-2xl px-3 py-3.5 text-left transition-colors ${
                        isActive
                          ? 'bg-accent/10 text-ink ring-1 ring-accent/30'
                          : 'hover:bg-surface/70'
                      }`}
                    >
                      <ModuleIcon
                        id={module.id}
                        className={`mt-1 h-[21px] w-[21px] shrink-0 ${
                          isActive ? 'text-accent' : 'text-muted'
                        }`}
                      />
                      <span className="flex-1">
                        <span className="block text-[18px] font-medium leading-snug">{module.title}</span>
                        <span className="mt-1.5 block font-mono text-[15px] uppercase tracking-[0.08em] text-muted">
                          {module.lectures} lectures · {module.hours}h
                        </span>
                      </span>
                      {done[module.id] && (
                        <CircleCheck className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                )
              })}
            </ol>
            <div className="mt-2 flex items-center justify-between border-t border-line px-3 py-3">
              <span className="label">
                {progress.moduleDone}/{subject.modules.length} complete
              </span>
              <Link
                to="/labs"
                className="inline-flex items-center gap-1 text-[16.5px] font-medium text-muted transition-colors hover:text-accent"
              >
                Labs
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <article className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone="accent">
              <ModuleIcon id={active.id} className="h-4 w-4" />
              Module
            </Chip>
            <Chip>{active.lectures} lectures</Chip>
            <Chip>{active.hours} hours</Chip>
            <Chip>
              {subject.name} · {subject.code}
            </Chip>
          </div>

          <h2 className="display mt-5 text-[clamp(2rem,2.8vw,2.5rem)] leading-[1.15]">{active.title}</h2>
          <p className="mt-4 max-w-2xl text-[20px] leading-relaxed text-muted">{active.summary}</p>

          <div className="mt-6 flex items-start gap-4 rounded-2xl border border-accent/25 bg-accent/5 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Lightbulb className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div>
              <div className="label">Learning outcome</div>
              <p className="mt-1 text-[19px] leading-relaxed">{active.outcome}</p>
            </div>
          </div>

          <div className="mt-9">
            <div className="label flex items-center gap-2.5 border-b border-line pb-3">
              <BookMarked className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
              Syllabus coverage
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {active.topics.map((topic) => (
                <li key={topic} className="flex items-start gap-3.5 border-b border-line py-3.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="text-[18px] leading-snug">{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9">
            <div className="panel book-page rounded-3xl p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="label">Notes</span>
                  {isCustomised && <Chip tone="accent">Edited</Chip>}
                  {savedAt && (
                    <span className="inline-flex items-center gap-1 text-[16px] font-medium text-accent">
                      <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      Saved
                    </span>
                  )}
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
                        className="cursor-pointer text-[16.5px] font-medium text-muted transition-colors hover:text-ink"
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
                          className="inline-flex cursor-pointer items-center gap-1.5 text-[16.5px] font-medium text-muted transition-colors hover:text-ink"
                        >
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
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
                        <PenLine className="h-4 w-4" aria-hidden="true" />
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
                  className="book-text mt-4 min-h-[320px] w-full resize-y rounded-xl border border-line bg-surface/40 p-4 text-[19px] leading-[1.75] outline-none focus:border-accent"
                  aria-label="Module notes"
                />
              ) : (
                <div className="book-text mt-4 space-y-4 text-[19px] leading-[1.8]">
                  {noteText.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <DoneButton
              done={Boolean(done[active.id])}
              onClick={() => toggleDone(active.id)}
              label="Mark module complete"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={active.n === 1}
                onClick={() => selectModule(subject.modules[active.n - 2].id)}
                className="btn btn-outline btn-sm disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                disabled={active.n === subject.modules.length}
                onClick={() => selectModule(subject.modules[active.n].id)}
                className="btn btn-outline btn-sm disabled:cursor-not-allowed disabled:opacity-35"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </Page>
  )
}

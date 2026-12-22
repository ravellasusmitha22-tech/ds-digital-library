import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, FlaskConical, ListChecks, Minus, Plus, Target, Terminal } from 'lucide-react'
import { useStore } from '../lib/store'
import { subjects, totalParts } from '../data/curriculum'
import CodeBlock from '../components/CodeBlock'
import { Chip, DoneButton, Page, Progress, Tabs } from '../components/ui'
import { LabIcon } from '../lib/icons'

export default function Labs() {
  const { done, toggleDone, subjectProgress } = useStore()
  const [subjectId, setSubjectId] = useState('ds')
  const [openId, setOpenId] = useState(null)
  const navigate = useNavigate()

  const subject = subjects.find((s) => s.id === subjectId)
  const progress = subjectProgress(subject)

  const openInPlayground = (lab) => {
    if (lab.lang === 'yaml' || lab.lang === 'docker' || lab.lang === 'bash') {
      sessionStorage.setItem('dslib.yaml', lab.code)
      navigate('/playground?tab=yaml')
      return
    }
    sessionStorage.setItem('dslib.code', lab.code)
    navigate('/playground')
  }

  return (
    <Page
      icon={FlaskConical}
      eyebrow={`${totalParts} graded parts`}
      title="Lab experiments"
      intro="Every experiment carries its objective, the parts you are assessed on, runnable code and the output to compare against. Python labs open directly in the playground."
      aside={
        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <span className="label">{subject.name} lab progress</span>
            <span className="font-mono text-[17px] tabular-nums">
              {progress.labDone}/{subject.labs.length}
            </span>
          </div>
          <Progress value={progress.labPct} className="mt-2" tone="accent" />
        </div>
      }
    >
      <Tabs
        tabs={subjects.map((s) => ({
          id: s.id,
          label: `${s.name} labs`,
          count: s.labs.length,
        }))}
        value={subjectId}
        onChange={(id) => {
          setSubjectId(id)
          setOpenId(null)
        }}
      />

      <div className="mt-6 space-y-4">
        {subject.labs.map((lab) => {
          const isOpen = openId === lab.id
          const isDone = Boolean(done[lab.id])
          return (
            <div
              key={lab.id}
              className={`panel overflow-hidden rounded-3xl transition-colors ${
                isOpen ? 'border-accent/50' : 'panel-hover'
              }`}
            >
              <div className="flex items-center gap-4 p-5 md:gap-5 md:px-6">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : lab.id)}
                  className="flex flex-1 cursor-pointer items-center gap-4 text-left md:gap-5"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-colors ${
                      isDone
                        ? 'border-accent/40 bg-accent/15 text-accent'
                        : 'border-line bg-surface/70 text-accent'
                    }`}
                  >
                    <LabIcon id={lab.id} className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[24px] font-semibold leading-snug tracking-[-0.015em]">
                      {lab.title}
                    </span>
                    <span className="mt-1.5 block font-mono text-[15.5px] uppercase tracking-[0.08em] text-muted">
                      {lab.parts.length} parts · {lab.hours}h · {lab.lang || 'python'}
                    </span>
                  </span>
                </button>
                <div className="hidden shrink-0 sm:block">
                  <DoneButton done={isDone} onClick={() => toggleDone(lab.id)} label="Complete" />
                </div>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : lab.id)}
                  aria-label={isOpen ? 'Collapse experiment' : 'Expand experiment'}
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line bg-card text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {isOpen ? (
                    <Minus className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Plus className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {isOpen && (
                <div className="border-t border-line px-5 py-7 md:px-6">
                  <div className="flex max-w-3xl items-start gap-3.5 rounded-2xl border border-accent/25 bg-accent/5 p-4">
                    <Target className="mt-0.5 h-6 w-6 shrink-0 text-accent" strokeWidth={1.8} aria-hidden="true" />
                    <p className="text-[19px] leading-relaxed text-muted">{lab.objective}</p>
                  </div>

                  <div className="mt-7 grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <div className="label flex items-center gap-2.5 border-b border-line pb-3">
                        <ListChecks className="h-5 w-5 text-accent" strokeWidth={1.8} aria-hidden="true" />
                        Assessed parts
                      </div>
                      <ol className="mt-1">
                        {lab.parts.map((part) => (
                          <li key={part} className="flex items-start gap-3.5 border-b border-line py-3.5">
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                              <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                            </span>
                            <span className="text-[18px] leading-snug">{part}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openInPlayground(lab)}
                          className="btn btn-solid btn-sm"
                        >
                          <Terminal className="h-4 w-4" aria-hidden="true" />
                          {lab.lang === 'python' || !lab.lang ? 'Run in playground' : 'Open in sandbox'}
                        </button>
                        <div className="sm:hidden">
                          <DoneButton done={isDone} onClick={() => toggleDone(lab.id)} label="Complete" />
                        </div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Chip>{subject.name}</Chip>
                        <Chip>
                          <LabIcon id={lab.id} className="h-4 w-4" />
                          Lab
                        </Chip>
                        <Chip>{lab.hours} hours</Chip>
                      </div>
                    </div>

                    <div className="space-y-6 lg:col-span-7">
                      <div>
                        <div className="label mb-2.5">Reference implementation</div>
                        <CodeBlock code={lab.code} lang={lab.lang || 'python'} maxHeight="420px" />
                      </div>
                      <div>
                        <div className="label mb-2.5">Expected output</div>
                        <pre className="overflow-x-auto rounded-xl border border-line bg-surface/40 p-4 font-mono text-[17px] leading-[1.7] text-muted">
                          {lab.output}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xl text-[18px] leading-relaxed text-muted">
          Marking a lab complete updates the subject progress on the home page and subjects page.
          Nothing is uploaded anywhere.
        </p>
        <span className="label">
          {progress.labDone} of {subject.labs.length} labs complete
        </span>
      </div>
    </Page>
  )
}

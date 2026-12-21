import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
      n="03"
      eyebrow={`${totalParts} graded parts`}
      title="Lab experiments"
      intro="Every experiment carries its objective, the parts you are assessed on, runnable code and the output to compare against. Python labs open directly in the playground."
      aside={
        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <span className="label">{subject.name} lab progress</span>
            <span className="font-mono text-[15.5px] tabular-nums">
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

      <div className="mt-2">
        {subject.labs.map((lab) => {
          const isOpen = openId === lab.id
          const isDone = Boolean(done[lab.id])
          return (
            <div key={lab.id} className="border-b border-line">
              <div className="flex items-center gap-4 py-4 md:gap-6">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : lab.id)}
                  className="flex flex-1 cursor-pointer items-center gap-4 text-left md:gap-6"
                  aria-expanded={isOpen}
                >
                  <LabIcon
                    id={lab.id}
                    className={`h-[22px] w-[22px] shrink-0 ${isDone ? 'text-accent' : 'text-muted'}`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[18.5px] font-medium leading-snug">{lab.title}</span>
                    <span className="mt-1 block font-mono text-[15px] uppercase tracking-[0.1em] text-muted">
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
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-line font-mono text-base text-muted transition-colors hover:border-ink hover:text-ink"
                >
                  {isOpen ? '−' : '+'}
                </button>
              </div>

              {isOpen && (
                <div className="pb-8">
                  <p className="max-w-3xl border-l-2 border-accent pl-4 text-[17px] leading-relaxed text-muted">
                    {lab.objective}
                  </p>

                  <div className="mt-6 grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <div className="label border-b border-line pb-2">Assessed parts</div>
                      <ol className="mt-1">
                        {lab.parts.map((part, index) => (
                          <li key={part} className="flex items-start gap-3 border-b border-line py-2.5">
                            <span className="font-mono text-[14.5px] text-muted">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="text-[16.5px] leading-snug">{part}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openInPlayground(lab)}
                          className="btn btn-solid btn-sm"
                        >
                          {lab.lang === 'python' || !lab.lang ? 'Run in playground' : 'Open in sandbox'}
                        </button>
                        <div className="sm:hidden">
                          <DoneButton done={isDone} onClick={() => toggleDone(lab.id)} label="Complete" />
                        </div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        <Chip>{subject.name}</Chip>
                        <Chip>
                          <LabIcon id={lab.id} className="mr-1.5 h-4 w-4" />
                          Lab
                        </Chip>
                        <Chip>{lab.hours} hours</Chip>
                      </div>
                    </div>

                    <div className="space-y-5 lg:col-span-7">
                      <div>
                        <div className="label mb-2">Reference implementation</div>
                        <CodeBlock code={lab.code} lang={lab.lang || 'python'} maxHeight="420px" />
                      </div>
                      <div>
                        <div className="label mb-2">Expected output</div>
                        <pre className="overflow-x-auto border border-line bg-surface/40 p-4 font-mono text-[16px] leading-[1.7] text-muted">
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
        <p className="max-w-xl text-[16.5px] leading-relaxed text-muted">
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

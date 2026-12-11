import { useEffect, useState } from 'react'
import { Modal } from './ui'
import { useStore } from '../lib/store'

const FIELDS = [
  { key: 'name', label: 'Full name' },
  { key: 'roll', label: 'Roll number' },
  { key: 'program', label: 'Programme' },
  { key: 'dept', label: 'Department' },
  { key: 'section', label: 'Section' },
  { key: 'semester', label: 'Semester' },
  { key: 'faculty', label: 'Faculty' },
  { key: 'university', label: 'University' },
  { key: 'phone', label: 'Phone' },
  { key: 'year', label: 'Year' },
]

export default function ProfileModal({ open, onClose }) {
  const { profile, updateProfile } = useStore()
  const [draft, setDraft] = useState(profile)

  useEffect(() => {
    if (open) setDraft(profile)
  }, [open, profile])

  const set = (key) => (event) => setDraft((d) => ({ ...d, [key]: event.target.value }))

  const save = (event) => {
    event.preventDefault()
    updateProfile(draft)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Student details" subtitle="Profile">
      <form onSubmit={save} className="space-y-4">
        <p className="text-[13.5px] leading-relaxed text-muted">
          These values appear on the home record, the ID card and the footer. They are saved in this
          browser only.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {FIELDS.map((field) => (
            <label key={field.key} className="block">
              <span className="label">{field.label}</span>
              <input
                className="field mt-1.5"
                value={draft[field.key] || ''}
                onChange={set(field.key)}
                autoComplete="off"
              />
            </label>
          ))}
        </div>
        <label className="block">
          <span className="label">Email</span>
          <input className="field mt-1.5" value={draft.email || ''} onChange={set('email')} autoComplete="off" />
        </label>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block">
            <span className="label">LinkedIn</span>
            <input className="field mt-1.5" value={draft.linkedin || ''} onChange={set('linkedin')} autoComplete="off" />
          </label>
          <label className="block">
            <span className="label">GitHub</span>
            <input className="field mt-1.5" value={draft.github || ''} onChange={set('github')} autoComplete="off" />
          </label>
          <label className="block">
            <span className="label">Instagram</span>
            <input
              className="field mt-1.5"
              value={draft.instagram || ''}
              onChange={set('instagram')}
              autoComplete="off"
            />
          </label>
        </div>
        <label className="block">
          <span className="label">Bio</span>
          <textarea
            className="field mt-1.5 min-h-[90px] resize-y"
            value={draft.bio || ''}
            onChange={set('bio')}
          />
        </label>
        <div className="flex items-center justify-end gap-3 pt-1">
          <button type="button" onClick={onClose} className="btn btn-outline btn-sm">
            Cancel
          </button>
          <button type="submit" className="btn btn-solid btn-sm">
            Save details
          </button>
        </div>
      </form>
    </Modal>
  )
}

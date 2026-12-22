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

// Shrink the chosen picture to a 360px square and keep it inside localStorage.
function toSquareDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const image = new Image()
      image.onerror = reject
      image.onload = () => {
        const size = 360
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        const scale = Math.max(size / image.width, size / image.height)
        const width = image.width * scale
        const height = image.height * scale
        ctx.drawImage(image, (size - width) / 2, (size - height) / 2, width, height)
        resolve(canvas.toDataURL('image/jpeg', 0.85))
      }
      image.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export default function ProfileModal({ open, onClose }) {
  const { profile, updateProfile } = useStore()
  const [draft, setDraft] = useState(profile)
  const [photoError, setPhotoError] = useState('')

  useEffect(() => {
    if (open) {
      setDraft(profile)
      setPhotoError('')
    }
  }, [open, profile])

  const set = (key) => (event) => setDraft((d) => ({ ...d, [key]: event.target.value }))

  const pickPhoto = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setPhotoError('Choose an image file, such as JPG or PNG.')
      return
    }
    try {
      const photo = await toSquareDataUrl(file)
      setDraft((d) => ({ ...d, photo }))
      setPhotoError('')
    } catch {
      setPhotoError('That picture could not be read. Try another file.')
    }
  }

  const save = (event) => {
    event.preventDefault()
    updateProfile(draft)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Student details" subtitle="Profile">
      <form onSubmit={save} className="space-y-4">
        <p className="text-[18px] leading-relaxed text-muted">
          These values appear on the home record, the ID card and the footer. They are saved in this
          browser only.
        </p>

        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-surface/40 p-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line-strong bg-surface">
            {draft.photo ? (
              <img src={draft.photo} alt="Profile" className="h-full w-full object-cover" />
            ) : (
              <span className="label px-1 text-center leading-tight">No photo</span>
            )}
          </div>
          <div>
            <span className="label">Profile photo</span>
            <div className="mt-2 flex flex-wrap gap-2">
              <label className="btn btn-outline btn-sm cursor-pointer">
                {draft.photo ? 'Change photo' : 'Add photo'}
                <input type="file" accept="image/*" className="hidden" onChange={pickPhoto} />
              </label>
              {draft.photo && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setDraft((d) => ({ ...d, photo: '' }))}
                >
                  Remove
                </button>
              )}
            </div>
            {photoError && <p className="mt-2 text-[16px] text-accent">{photoError}</p>}
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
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
        <div className="grid gap-3.5 sm:grid-cols-3">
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
            className="field mt-1.5 min-h-[100px] resize-y"
            value={draft.bio || ''}
            onChange={set('bio')}
          />
        </label>
        <div className="flex items-center justify-end gap-3 pt-2">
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

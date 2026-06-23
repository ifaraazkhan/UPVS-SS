import { useState } from 'react'
import Modal from './Modal.jsx'
import { nextEmptyMeetingIndex } from '../lib/store.js'
import { isoToDisplay, todayIso } from '../lib/format.js'

export default function AddDateModal({ petition, onSave, onClose }) {
  const [date, setDate] = useState(todayIso())
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const md = petition.meetingDates || []
  const slot = nextEmptyMeetingIndex(md)
  const label = slot >= 0 ? md[slot].label : '—'
  const filled = md.filter((m) => m.date)

  function handleSave() {
    if (!date) { setError('कृपया तिथि चुनें'); return }
    onSave({ date, note })
  }

  return (
    <Modal title={`बैठक तिथि जोड़ें — याचिका सं. ${petition.petitionNo}`} onClose={onClose}>
      {filled.length > 0 && (
        <div className="md-history">
          <div className="md-history-title">पूर्व बैठक तिथियां:</div>
          <ul>
            {filled.map((m) => (
              <li key={m.label}>
                <strong>{m.label}.</strong> {isoToDisplay(m.date)}{m.note ? ` — ${m.note}` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="muted">अगला स्लॉट: <strong>{label}</strong></p>

      {error && <div className="alert alert-error">{error}</div>}

      <label className="field">
        <span className="field-label">तिथि (Date)</span>
        <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <label className="field">
        <span className="field-label">टिप्पणी (Note) — वैकल्पिक</span>
        <input className="input" value={note} onChange={(e) => setNote(e.target.value)} />
      </label>

      <div className="modal-actions">
        <button className="btn btn-ghost" onClick={onClose}>रद्द करें</button>
        <button className="btn btn-primary" onClick={handleSave}>जोड़ें</button>
      </div>
    </Modal>
  )
}

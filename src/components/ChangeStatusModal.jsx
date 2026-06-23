import { useState } from 'react'
import Modal from './Modal.jsx'
import { OVERALL_STATUS } from '../data/seed.js'

export default function ChangeStatusModal({ petition, onSave, onClose }) {
  const [value, setValue] = useState(petition.overallStatus || OVERALL_STATUS[0])

  return (
    <Modal title={`स्थिति बदलें — याचिका सं. ${petition.petitionNo}`} onClose={onClose}>
      <p className="muted">वर्तमान स्थिति: <strong>{petition.overallStatus}</strong></p>
      <div className="radio-group">
        {OVERALL_STATUS.map((s) => (
          <label key={s} className="radio">
            <input
              type="radio"
              name="overallStatus"
              value={s}
              checked={value === s}
              onChange={() => setValue(s)}
            />
            <span>{s}</span>
          </label>
        ))}
      </div>
      <div className="modal-actions">
        <button className="btn btn-ghost" onClick={onClose}>रद्द करें</button>
        <button className="btn btn-primary" onClick={() => onSave(value)}>सहेजें</button>
      </div>
    </Modal>
  )
}

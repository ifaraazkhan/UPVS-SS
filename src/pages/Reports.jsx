import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  search,
  lookups,
  patchStatus,
  patchMeetingDate,
  allMeetingSlotsFilled,
  resetStore
} from '../lib/store.js'
import { STATUS, OVERALL_STATUS } from '../data/seed.js'
import { useAuth } from '../lib/auth.jsx'
import { isoToDisplay, truncate } from '../lib/format.js'
import ChangeStatusModal from '../components/ChangeStatusModal.jsx'
import AddDateModal from '../components/AddDateModal.jsx'
import PrintableRegister from '../components/PrintableRegister.jsx'

const FILTER_LABELS = {
  petitionNo: 'याचिका सं.', year: 'वर्ष', memberName: 'सदस्य', district: 'जनपद',
  department: 'विभाग', status: 'याचिका की स्थिति', overallStatus: 'स्थिति',
  subCommittee: 'उप समिति', admissionDateFrom: 'ग्राह्यता से', admissionDateTo: 'ग्राह्यता तक',
  forwardedDateFrom: 'प्रेषण से', forwardedDateTo: 'प्रेषण तक', q: 'खोज'
}

function summarizeFilters(f) {
  const parts = Object.entries(f)
    .filter(([, v]) => v)
    .map(([k, v]) => `${FILTER_LABELS[k] || k}: ${v}`)
  return parts.join(' | ')
}

const EMPTY_FILTERS = {
  petitionNo: '', year: '', memberName: '', district: '', department: '',
  status: '', overallStatus: '', subCommittee: '',
  admissionDateFrom: '', admissionDateTo: '',
  forwardedDateFrom: '', forwardedDateTo: '', q: ''
}

const PAGE_SIZE = 8

export default function Reports() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const [draft, setDraft] = useState(EMPTY_FILTERS)
  const [applied, setApplied] = useState(EMPTY_FILTERS)
  const [page, setPage] = useState(1)
  const [sortBy, setSortBy] = useState('serialNo')
  const [sortDir, setSortDir] = useState('asc')
  const [tick, setTick] = useState(0) // force re-query after mutations
  const [statusModal, setStatusModal] = useState(null)
  const [dateModal, setDateModal] = useState(null)
  const [toast, setToast] = useState('')

  const result = useMemo(
    () => search(applied, { page, pageSize: PAGE_SIZE, sortBy, sortDir }),
    [applied, page, sortBy, sortDir, tick]
  )

  const totalPages = Math.max(1, Math.ceil(result.total / PAGE_SIZE))

  // All matching records (every page) — used only for the printable register.
  const allMatching = useMemo(
    () => search(applied, { page: 1, pageSize: 100000, sortBy, sortDir }).items,
    [applied, sortBy, sortDir, tick]
  )

  function setField(key, value) {
    setDraft((d) => ({ ...d, [key]: value }))
  }

  function runSearch(e) {
    e?.preventDefault()
    setApplied(draft)
    setPage(1)
  }

  function clearFilters() {
    setDraft(EMPTY_FILTERS)
    setApplied(EMPTY_FILTERS)
    setPage(1)
  }

  function toggleSort(col) {
    if (sortBy === col) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortBy(col)
      setSortDir('asc')
    }
  }

  function flash(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  function handleStatusSave(value) {
    patchStatus(statusModal.id, value, user?.username)
    setStatusModal(null)
    setTick((t) => t + 1)
    flash('स्थिति अपडेट की गई।')
  }

  function handleDateSave({ date, note }) {
    try {
      patchMeetingDate(dateModal.id, { date, note }, user?.username)
      setDateModal(null)
      setTick((t) => t + 1)
      flash('बैठक तिथि जोड़ी गई।')
    } catch (err) {
      flash(err.message)
    }
  }

  function handleReset() {
    if (confirm('सभी डेटा को मूल सीड डेटा पर रीसेट करें? आपके बदलाव हट जाएंगे।')) {
      resetStore()
      clearFilters()
      setTick((t) => t + 1)
      flash('डेटा रीसेट कर दिया गया।')
    }
  }

  const sortArrow = (col) => (sortBy === col ? (sortDir === 'asc' ? ' ▲' : ' ▼') : '')

  return (
    <div className="reports">
      {toast && <div className="toast">{toast}</div>}

      <div className="page-head">
        <h2>रिपोर्ट / खोज</h2>
        <div className="page-head-actions">
          <button className="btn btn-ghost" onClick={handleReset} title="सीड डेटा पर लौटें">डेटा रीसेट</button>
          <button
            className="btn"
            onClick={() => window.print()}
            disabled={allMatching.length === 0}
            title="खोजे गए सभी रिकॉर्ड प्रिंट करें"
          >
            🖨 प्रिंट / रिपोर्ट
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/petitions/new')}>+ नई याचिका</button>
        </div>
      </div>

      {/* ---- Filter panel ---- */}
      <form className="filters" onSubmit={runSearch}>
        <div className="filters-grid">
          <Field label="याचिका संख्या">
            <input className="input" value={draft.petitionNo} onChange={(e) => setField('petitionNo', e.target.value)} />
          </Field>
          <Field label="वर्ष">
            <input className="input" inputMode="numeric" value={draft.year} onChange={(e) => setField('year', e.target.value)} />
          </Field>
          <Field label="सदस्य (विधायक)">
            <select className="input" value={draft.memberName} onChange={(e) => setField('memberName', e.target.value)}>
              <option value="">— सभी —</option>
              {lookups.members.map((m) => <option key={m.id} value={m.name}>{m.name}</option>)}
            </select>
          </Field>
          <Field label="जनपद">
            <select className="input" value={draft.district} onChange={(e) => setField('district', e.target.value)}>
              <option value="">— सभी —</option>
              {lookups.districts.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </Field>
          <Field label="विभाग">
            <select className="input" value={draft.department} onChange={(e) => setField('department', e.target.value)}>
              <option value="">— सभी —</option>
              {lookups.departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </Field>
          <Field label="याचिका की स्थिति">
            <select className="input" value={draft.status} onChange={(e) => setField('status', e.target.value)}>
              <option value="">— सभी —</option>
              {STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="स्थिति (लंबित/निस्तारित)">
            <select className="input" value={draft.overallStatus} onChange={(e) => setField('overallStatus', e.target.value)}>
              <option value="">— सभी —</option>
              {OVERALL_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="उप समिति">
            <select className="input" value={draft.subCommittee} onChange={(e) => setField('subCommittee', e.target.value)}>
              <option value="">— सभी —</option>
              {lookups.subCommittees.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="ग्राह्यता तिथि (से)">
            <input className="input" type="date" value={draft.admissionDateFrom} onChange={(e) => setField('admissionDateFrom', e.target.value)} />
          </Field>
          <Field label="ग्राह्यता तिथि (तक)">
            <input className="input" type="date" value={draft.admissionDateTo} onChange={(e) => setField('admissionDateTo', e.target.value)} />
          </Field>
          <Field label="प्रेषण तिथि (से)">
            <input className="input" type="date" value={draft.forwardedDateFrom} onChange={(e) => setField('forwardedDateFrom', e.target.value)} />
          </Field>
          <Field label="प्रेषण तिथि (तक)">
            <input className="input" type="date" value={draft.forwardedDateTo} onChange={(e) => setField('forwardedDateTo', e.target.value)} />
          </Field>
          <Field label="मुक्त खोज (विवरण / आख्या)" wide>
            <input className="input" placeholder="विषय या आख्या में खोजें…" value={draft.q} onChange={(e) => setField('q', e.target.value)} />
          </Field>
        </div>
        <div className="filters-actions">
          <button type="submit" className="btn btn-primary">खोजें</button>
          <button type="button" className="btn btn-ghost" onClick={clearFilters}>फ़िल्टर साफ़ करें</button>
        </div>
      </form>

      {/* ---- Result count ---- */}
      <div className="result-bar">
        <span className="result-count">{result.total} रिकॉर्ड मिले</span>
      </div>

      {/* ---- Excel-like table ---- */}
      <div className="table-scroll">
        <table className="register">
          <thead>
            <tr>
              <th className="sortable" onClick={() => toggleSort('serialNo')}>क्रमांक{sortArrow('serialNo')}</th>
              <th className="sortable" onClick={() => toggleSort('petitionNo')}>याचिका सं.{sortArrow('petitionNo')}</th>
              <th className="sortable" onClick={() => toggleSort('year')}>वर्ष{sortArrow('year')}</th>
              <th className="col-subject">याचिका का विवरण</th>
              <th>सदस्य (विधायक)</th>
              <th>जनपद</th>
              <th>विभाग</th>
              <th>याचिका की स्थिति</th>
              <th>स्थिति</th>
              <th>प्रेषण तिथि</th>
              <th className="col-actions">कार्रवाई</th>
            </tr>
          </thead>
          <tbody>
            {result.items.length === 0 && (
              <tr>
                <td colSpan={11} className="empty-row">कोई रिकॉर्ड नहीं मिला।</td>
              </tr>
            )}
            {result.items.map((p) => {
              const filled = allMeetingSlotsFilled(p.meetingDates)
              return (
                <tr key={p.id}>
                  <td>{p.serialNo}</td>
                  <td>{p.petitionNo}</td>
                  <td>{p.year}</td>
                  <td className="col-subject" title={p.subject}>{truncate(p.subject, 90)}</td>
                  <td>{p.memberName}</td>
                  <td>{p.district}</td>
                  <td>{p.department}</td>
                  <td><StatusPill value={p.status} /></td>
                  <td><OverallPill value={p.overallStatus} /></td>
                  <td className="nowrap">{isoToDisplay(p.forwardedDate)}</td>
                  <td className="col-actions">
                    <div className="row-actions">
                      <button className="btn btn-xs btn-update" onClick={() => navigate(`/petitions/${p.id}/edit`)}>अपडेट</button>
                      <button className="btn btn-xs btn-status" onClick={() => setStatusModal(p)}>स्थिति बदलें</button>
                      <button
                        className="btn btn-xs btn-date"
                        disabled={filled}
                        title={filled ? 'सभी 10 बैठक तिथियां भरी जा चुकी हैं' : 'बैठक तिथि जोड़ें'}
                        onClick={() => setDateModal(p)}
                      >
                        तिथि जोड़ें
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* ---- Pagination ---- */}
      <div className="pager">
        <button className="btn btn-ghost" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>‹ पिछला</button>
        <span className="pager-info">पृष्ठ {page} / {totalPages}</span>
        <button className="btn btn-ghost" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>अगला ›</button>
      </div>

      {/* Print-only register (all searched records, every page) */}
      <PrintableRegister items={allMatching} filterSummary={summarizeFilters(applied)} />

      {statusModal && (
        <ChangeStatusModal petition={statusModal} onSave={handleStatusSave} onClose={() => setStatusModal(null)} />
      )}
      {dateModal && (
        <AddDateModal petition={dateModal} onSave={handleDateSave} onClose={() => setDateModal(null)} />
      )}
    </div>
  )
}

function Field({ label, wide, children }) {
  return (
    <label className={'field' + (wide ? ' field-wide' : '')}>
      <span className="field-label">{label}</span>
      {children}
    </label>
  )
}

function StatusPill({ value }) {
  const cls = value === 'ग्राह्य' ? 'pill pill-green'
    : value === 'अग्राह्य' ? 'pill pill-red'
    : 'pill pill-amber'
  return <span className={cls}>{value}</span>
}

function OverallPill({ value }) {
  const cls = value === 'निस्तारित' ? 'pill pill-green' : 'pill pill-amber'
  return <span className={cls}>{value}</span>
}

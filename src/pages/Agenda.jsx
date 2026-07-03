import { useMemo, useState } from 'react'
import { search, lookups } from '../lib/store.js'
import { OVERALL_STATUS } from '../data/seed.js'

const HINDI_MONTHS = [
  'जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितम्बर', 'अक्टूबर', 'नवम्बर', 'दिसम्बर'
]

function hindiLongDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${Number(d)} ${HINDI_MONTHS[Number(m) - 1]}, ${y}`
}
function dottedDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}.${m}.${y}`
}
function lastMeetingDate(p) {
  const filled = (p.meetingDates || []).filter((x) => x.date)
  return filled.length ? filled[filled.length - 1].date : ''
}
// "अन्य विवरण" column — prefer an action-taken note, else the standard
// "committee-meeting directions / report awaited" line built from the last meeting.
function otherDetails(p) {
  if (p.actionTakenReport && p.actionTakenReport.trim()) return p.actionTakenReport.trim()
  const lm = lastMeetingDate(p)
  if (lm) return `समिति की बैठक दिनांक ${dottedDate(lm)} में दिये गये निर्देशानुसार कृत कार्यवाही की आख्या अपेक्षित`
  return ''
}

export default function Agenda() {
  const departments = lookups.departments
  const defaultDept = useMemo(() => {
    const energy = departments.find((d) => /ऊर्जा/.test(d.name))
    return (energy || departments[0])?.name || ''
  }, [departments])

  const [department, setDepartment] = useState(defaultDept)
  const [agendaDate, setAgendaDate] = useState('2026-07-20')
  const [overallStatus, setOverallStatus] = useState('लंबित')

  const items = useMemo(() => {
    if (!department) return []
    const filters = { department }
    if (overallStatus) filters.overallStatus = overallStatus
    return search(filters, { page: 1, pageSize: 100000, sortBy: 'year', sortDir: 'asc' }).items
  }, [department, overallStatus])

  return (
    <div className="agenda-page">
      {/* ---- controls (not printed) ---- */}
      <div className="agenda-controls">
        <label className="field">
          <span className="field-label">विभाग (Department)</span>
          <select className="input" value={department} onChange={(e) => setDepartment(e.target.value)}>
            {departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
        </label>
        <label className="field">
          <span className="field-label">बैठक दिनांक (Meeting date)</span>
          <input className="input" type="date" value={agendaDate} onChange={(e) => setAgendaDate(e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">स्थिति</span>
          <select className="input" value={overallStatus} onChange={(e) => setOverallStatus(e.target.value)}>
            <option value="">— सभी —</option>
            {OVERALL_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <div className="agenda-controls-actions">
          <span className="result-count">{items.length} याचिकाएं</span>
          <button className="btn btn-primary" onClick={() => window.print()} disabled={items.length === 0}>
            🖨 कार्यसूची प्रिंट करें
          </button>
        </div>
      </div>

      {/* ---- the agenda document (styled + printed exactly) ---- */}
      <div className="agenda-doc">
        <div className="agenda-head">
          <div className="ah1">याचिका समिति, विधान सभा उत्तर प्रदेश</div>
          <div className="ah2">{department}</div>
          <div className="ah3">बैठक की कार्यसूची दिनांक {hindiLongDate(agendaDate)}</div>
        </div>

        <table className="agenda-table">
          <colgroup>
            <col style={{ width: '5%' }} />
            <col style={{ width: '7%' }} />
            <col style={{ width: '6%' }} />
            <col style={{ width: '4%' }} />
            <col style={{ width: '34%' }} />
            <col style={{ width: '20%' }} />
            <col style={{ width: '24%' }} />
          </colgroup>
          <thead>
            <tr>
              <th rowSpan={2}>क्र0<br />सं0</th>
              <th colSpan={2}>याचिका</th>
              <th rowSpan={2}>कम्प्यू0<br />सं0</th>
              <th rowSpan={2}>याचिका का विवरण</th>
              <th rowSpan={2}>याचिका उपस्थापित करने वाले<br />मा0 सदस्य का नाम</th>
              <th rowSpan={2}>अन्य विवरण</th>
            </tr>
            <tr>
              <th>संख्या</th>
              <th>वर्ष</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr><td colSpan={7} className="ag-empty">इस विभाग हेतु कोई याचिका नहीं</td></tr>
            )}
            {items.map((p, i) => (
              <tr key={p.id}>
                <td className="ag-center">{i + 1}</td>
                <td className="ag-center">{p.petitionNo}</td>
                <td className="ag-center">{p.year}</td>
                <td className="ag-fileno">{p.fileNo ? <span>{p.fileNo}</span> : ''}</td>
                <td className="ag-subject">{p.subject}</td>
                <td className="ag-member">{p.memberName}</td>
                <td className="ag-other">{otherDetails(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

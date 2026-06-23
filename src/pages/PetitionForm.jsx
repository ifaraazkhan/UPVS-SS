import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  lookups, getById, create, update, validate, emptyMeetingDates
} from '../lib/store.js'
import { STATUS, OVERALL_STATUS } from '../data/seed.js'
import { useAuth } from '../lib/auth.jsx'
import { isoToDisplay } from '../lib/format.js'

const BLANK = {
  petitionNo: '', year: '', fileNo: '',
  subject: '',
  memberName: '', constituency: '', district: '',
  status: '', admissionDate: '', presentedDate: '',
  department: '', departmentCode: '', forwardedDate: '',
  actionTakenReport: '',
  overallStatus: '', subCommittee: '', remarks: ''
}

export default function PetitionForm({ mode }) {
  const isEdit = mode === 'edit'
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [form, setForm] = useState(BLANK)
  const [meetingDates, setMeetingDates] = useState(emptyMeetingDates())
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loaded, setLoaded] = useState(!isEdit)

  useEffect(() => {
    if (isEdit) {
      const rec = getById(id)
      if (!rec) {
        setServerError('याचिका नहीं मिली।')
        setLoaded(true)
        return
      }
      const { meetingDates: md, ...rest } = rec
      setForm({ ...BLANK, ...rest })
      setMeetingDates(md?.length ? md : emptyMeetingDates())
      setLoaded(true)
    }
  }, [isEdit, id])

  const filledMeetings = useMemo(
    () => (meetingDates || []).filter((m) => m.date),
    [meetingDates]
  )

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  // Member -> auto-fill constituency + district
  function onMemberChange(name) {
    const m = lookups.members.find((x) => x.name === name)
    setForm((f) => ({
      ...f,
      memberName: name,
      constituency: m ? m.constituency : f.constituency,
      district: m ? m.district : f.district
    }))
  }

  // Department -> auto-fill department code (editable afterwards)
  function onDepartmentChange(name) {
    const d = lookups.departments.find((x) => x.name === name)
    setForm((f) => ({
      ...f,
      department: name,
      departmentCode: d ? d.code : f.departmentCode
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setServerError('')
    const record = { ...form, meetingDates }
    const errs = validate(record)
    setErrors(errs)
    if (Object.keys(errs).length) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    try {
      const saved = isEdit
        ? update(id, record, user?.username)
        : create(record, user?.username)
      navigate('/', { replace: true })
      // toast handled on Reports via simple flash isn't shared; navigate is enough
      void saved
    } catch (err) {
      if (err.fields) setErrors(err.fields)
      else setServerError(err.message)
    }
  }

  if (!loaded) return <div className="center-msg">लोड हो रहा है…</div>

  return (
    <div className="form-page">
      <div className="page-head">
        <h2>{isEdit ? 'याचिका अपडेट करें' : 'नई याचिका'}</h2>
        <button className="btn btn-ghost" onClick={() => navigate('/')}>← वापस</button>
      </div>

      {serverError && <div className="alert alert-error">{serverError}</div>}
      {Object.keys(errors).length > 0 && (
        <div className="alert alert-error">कृपया आवश्यक फ़ील्ड भरें (नीचे चिह्नित)।</div>
      )}

      {/* Meeting-date history (read-only) shown above editable fields when editing */}
      {isEdit && (
        <section className="card">
          <h3 className="card-title">विभागीय बैठक तिथियां (I–X)</h3>
          {filledMeetings.length === 0 ? (
            <p className="muted">अभी तक कोई बैठक तिथि दर्ज नहीं है। (रिपोर्ट पृष्ठ से "तिथि जोड़ें" का उपयोग करें।)</p>
          ) : (
            <ol className="md-list">
              {filledMeetings.map((m) => (
                <li key={m.label}>
                  <strong>{m.label}.</strong> {isoToDisplay(m.date)}{m.note ? ` — ${m.note}` : ''}
                </li>
              ))}
            </ol>
          )}
        </section>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <Section title="याचिका विवरण">
          <Grid>
            <FormField label="याचिका संख्या" required error={errors.petitionNo}>
              <input className="input" value={form.petitionNo} onChange={(e) => set('petitionNo', e.target.value)} />
            </FormField>
            <FormField label="वर्ष" required error={errors.year}>
              <input className="input" inputMode="numeric" maxLength={4} value={form.year} onChange={(e) => set('year', e.target.value.replace(/\D/g, ''))} />
            </FormField>
            <FormField label="कम्प्यूटर / फाइल संख्या">
              <input className="input" value={form.fileNo} onChange={(e) => set('fileNo', e.target.value)} />
            </FormField>
          </Grid>
          <FormField label="याचिका का विवरण" required error={errors.subject} wide>
            <textarea className="input textarea" rows={4} value={form.subject} onChange={(e) => set('subject', e.target.value)} />
          </FormField>
        </Section>

        <Section title="सदस्य / स्थान">
          <Grid>
            <FormField label="प्रस्तुतकर्ता सदस्य (विधायक)">
              <select className="input" value={form.memberName} onChange={(e) => onMemberChange(e.target.value)}>
                <option value="">— चुनें —</option>
                {lookups.members.map((m) => <option key={m.id} value={m.name}>{m.name}</option>)}
              </select>
            </FormField>
            <FormField label="विधान सभा क्षेत्र">
              <input className="input" value={form.constituency} onChange={(e) => set('constituency', e.target.value)} placeholder="सदस्य चुनने पर स्वतः भरता है" />
            </FormField>
            <FormField label="जनपद">
              <select className="input" value={form.district} onChange={(e) => set('district', e.target.value)}>
                <option value="">— चुनें —</option>
                {lookups.districts.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
              </select>
            </FormField>
          </Grid>
        </Section>

        <Section title="स्थिति एवं तिथियां">
          <Grid>
            <FormField label="याचिका की स्थिति" required error={errors.status}>
              <select className="input" value={form.status} onChange={(e) => set('status', e.target.value)}>
                <option value="">— चुनें —</option>
                {STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </FormField>
            {form.status === 'ग्राह्य' && (
              <FormField label="ग्राह्यता की तिथि">
                <input className="input" type="date" value={form.admissionDate} onChange={(e) => set('admissionDate', e.target.value)} />
              </FormField>
            )}
            <FormField label="उपस्थापित करने की तिथि">
              <input className="input" type="date" value={form.presentedDate} onChange={(e) => set('presentedDate', e.target.value)} />
            </FormField>
            <FormField label="स्थिति (लंबित/निस्तारित)" required error={errors.overallStatus}>
              <select className="input" value={form.overallStatus} onChange={(e) => set('overallStatus', e.target.value)}>
                <option value="">— चुनें —</option>
                {OVERALL_STATUS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </FormField>
            <FormField label="उप समिति">
              <select className="input" value={form.subCommittee} onChange={(e) => set('subCommittee', e.target.value)}>
                <option value="">— चुनें —</option>
                {lookups.subCommittees.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </FormField>
          </Grid>
        </Section>

        <Section title="विभाग एवं प्रेषण">
          <Grid>
            <FormField label="संबंधित विभाग का नाम">
              <select className="input" value={form.department} onChange={(e) => onDepartmentChange(e.target.value)}>
                <option value="">— चुनें —</option>
                {lookups.departments.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
              </select>
            </FormField>
            <FormField label="विभाग कोड">
              <input className="input" value={form.departmentCode} onChange={(e) => set('departmentCode', e.target.value)} placeholder="विभाग चुनने पर स्वतः भरता है" />
            </FormField>
            <FormField label="विभाग प्रेषण तिथि">
              <input className="input" type="date" value={form.forwardedDate} onChange={(e) => set('forwardedDate', e.target.value)} />
            </FormField>
          </Grid>
        </Section>

        <Section title="आख्या / टिप्पणी">
          <FormField label="आख्या (विभाग का उत्तर / की गई कार्रवाई)" wide>
            <textarea className="input textarea" rows={4} value={form.actionTakenReport} onChange={(e) => set('actionTakenReport', e.target.value)} />
          </FormField>
          <FormField label="अन्य टिप्पणी" wide>
            <textarea className="input textarea" rows={2} value={form.remarks} onChange={(e) => set('remarks', e.target.value)} />
          </FormField>
        </Section>

        <div className="form-actions">
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/')}>रद्द करें</button>
          <button type="submit" className="btn btn-primary">{isEdit ? 'अपडेट सहेजें' : 'याचिका सहेजें'}</button>
        </div>
      </form>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="card">
      <h3 className="card-title">{title}</h3>
      {children}
    </section>
  )
}

function Grid({ children }) {
  return <div className="form-grid">{children}</div>
}

function FormField({ label, required, error, wide, children }) {
  return (
    <label className={'field' + (wide ? ' field-wide' : '') + (error ? ' field-error' : '')}>
      <span className="field-label">
        {label}{required && <span className="req"> *</span>}
      </span>
      {children}
      {error && <span className="field-err-msg">{error}</span>}
    </label>
  )
}

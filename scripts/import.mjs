import XLSX from 'xlsx'
import os from 'os'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { krutiToUnicode } from './krutidev.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const file = path.join(os.homedir(), 'Downloads', 'Yachika Master file feb 2026.xlsx')
const wb = XLSX.readFile(file, { cellDates: true })
const rows = XLSX.utils.sheet_to_json(wb.Sheets['DP WISE LIST feb 26'], { header: 1, defval: '', blankrows: false })

const PER_YEAR_CAP = 12
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

// ---- helpers ----
function parseDate(v) {
  if (v == null || v === '') return ''
  if (v instanceof Date && !isNaN(v)) {
    const y = v.getFullYear(), m = String(v.getMonth() + 1).padStart(2, '0'), d = String(v.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }
  let s = String(v).trim().replace(/[&./]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')
  const parts = s.split('-')
  if (parts.length !== 3) return ''
  let [d, m, y] = parts.map((x) => x.trim())
  if (!/^\d+$/.test(d) || !/^\d+$/.test(m) || !/^\d+$/.test(y)) return ''
  if (y.length === 2) y = '20' + y
  const dd = d.padStart(2, '0'), mm = m.padStart(2, '0')
  if (+mm < 1 || +mm > 12 || +dd < 1 || +dd > 31 || +y < 2000 || +y > 2030) return ''
  return `${y}-${mm}-${dd}`
}

function normStatus(raw) {
  const s = krutiToUnicode(raw)
  if (/अग्रा/.test(s)) return 'अग्राह्य'
  if (/विचार/.test(s)) return 'विचाराधीन'
  return 'ग्राह्य'
}
function normOverall(raw) {
  const s = krutiToUnicode(raw)
  if (/निस्तार/.test(s)) return 'निस्तारित'
  return 'लंबित'
}
function cleanText(raw) {
  return krutiToUnicode(raw).replace(/\s+/g, ' ').trim()
}
function extractDistrict(subject) {
  // subjects begin "जनपद <name> ..." — take the first place word, plus an
  // optional "नगर"/"देहात" qualifier (e.g. "कानपुर नगर").
  const m = subject.match(/जनपद\s+([^\s,।]+)(\s+(?:नगर|देहात))?/)
  if (!m) return ''
  return (m[1] + (m[2] || '')).replace(/[,।]/g, '').trim()
}
function extractMember(rawC5) {
  const s = cleanText(rawC5)
  if (!s || /^अभ्यावेदन/.test(s)) return ''
  if (!/(सदस्य|श्री|डा|श्रीमती|ई०|ई0)/.test(s)) return ''
  return s.split(/[,]/)[0].replace(/मा०?0?\s*सदस्य.*/, '').trim()
}

// ---- collect valid rows grouped by year ----
const byYear = {}
for (let i = 3; i < rows.length; i++) {
  const r = rows[i]
  const petitionNo = String(r[1] ?? '').trim()
  const year = String(r[2] ?? '').trim()
  if (!/\d/.test(petitionNo) || !/^\d{4}$/.test(year)) continue
  ;(byYear[year] = byYear[year] || []).push(i)
}

// ---- stratified sample: up to CAP per year, evenly spaced ----
const picked = []
for (const year of Object.keys(byYear).sort()) {
  const idxs = byYear[year]
  const take = Math.min(PER_YEAR_CAP, idxs.length)
  const step = idxs.length / take
  for (let k = 0; k < take; k++) picked.push(idxs[Math.floor(k * step)])
}

// ---- build records ----
const petitions = []
let serial = 0
for (const i of picked) {
  const r = rows[i]
  const subject = cleanText(r[4])
  const meetingDates = ROMAN.map((label, k) => ({ label, date: parseDate(r[13 + k]), note: '' }))
  serial++
  petitions.push({
    serialNo: serial,
    petitionNo: String(r[1]).trim(),
    year: Number(r[2]),
    fileNo: /[A-Za-z]/.test(String(r[3] ?? '')) ? cleanText(r[3]) : String(r[3] ?? '').trim(),
    subject,
    meetingDates,
    memberName: extractMember(r[5]),
    constituency: '',
    district: extractDistrict(subject),
    status: normStatus(r[6]),
    admissionDate: parseDate(r[7]),
    presentedDate: parseDate(r[8]),
    department: cleanText(r[9]).replace(/।$/, '').trim(),
    departmentCode: String(r[10] ?? '').trim(),
    forwardedDate: parseDate(r[11]),
    actionTakenReport: cleanText(r[12]),
    overallStatus: normOverall(r[23]),
    subCommittee: /\d/.test(String(r[28] ?? '')) ? `उप समिति - ${String(r[28]).trim()}` : '',
    remarks: ''
  })
}

// ---- derive lookups ----
const deptMap = new Map()
for (const p of petitions) {
  if (p.department && !deptMap.has(p.department)) deptMap.set(p.department, p.departmentCode || '')
}
const departments = [...deptMap.entries()].map(([name, code], i) => ({ id: `dep${i + 1}`, name, code: code || String(i + 1) }))

const distSet = [...new Set(petitions.map((p) => p.district).filter(Boolean))].sort()
const districts = distSet.map((name, i) => ({ id: `d${i + 1}`, name }))

const memSet = [...new Set(petitions.map((p) => p.memberName).filter(Boolean))].sort()
const members = memSet.map((name, i) => ({ id: `m${i + 1}`, name, constituency: '', district: '' }))

// ---- write module ----
const banner = `// AUTO-GENERATED from "Yachika Master file feb 2026.xlsx" (sheet "DP WISE LIST feb 26").
// Kruti Dev 010 text converted to Unicode via scripts/krutidev.mjs.
// Stratified sample: up to ${PER_YEAR_CAP} petitions per year. Regenerate: node scripts/import.mjs
`
const out = `${banner}
export const petitions = ${JSON.stringify(petitions, null, 2)}

export const departments = ${JSON.stringify(departments, null, 2)}

export const districts = ${JSON.stringify(districts, null, 2)}

export const members = ${JSON.stringify(members, null, 2)}
`
const target = path.join(__dirname, '..', 'src', 'data', 'imported.js')
fs.writeFileSync(target, out)

// ---- summary ----
const yc = {}
for (const p of petitions) yc[p.year] = (yc[p.year] || 0) + 1
console.log('wrote', path.relative(path.join(__dirname, '..'), target))
console.log('petitions:', petitions.length, 'by year:', JSON.stringify(yc))
console.log('departments:', departments.length, '| districts:', districts.length, '| members:', members.length)
console.log('\n--- sample records ---')
for (const p of [petitions[0], petitions[Math.floor(petitions.length / 2)], petitions[petitions.length - 1]]) {
  console.log(`\n#${p.serialNo} [${p.petitionNo}/${p.year}] ${p.status}/${p.overallStatus} dist=${p.district || '—'} dept=${p.department || '—'}`)
  console.log(`  member: ${p.memberName || '—'}`)
  console.log(`  subject: ${p.subject.slice(0, 100)}`)
  console.log(`  adm=${p.admissionDate||'—'} fwd=${p.forwardedDate||'—'} meetings=${p.meetingDates.filter(m=>m.date).map(m=>m.label+':'+m.date).join(',')||'—'}`)
}

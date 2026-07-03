// localStorage-backed data store for the React-only MVP demo.
//
// This module deliberately mirrors the backend API shape described in the spec
// (list/search with filters + pagination + sort, create, update, patch status,
// patch meeting-date). When a real Node/Express + JSON-file backend is added
// later, only this module needs to be swapped for fetch() calls — the pages
// already consume it as if it were async-ish synchronous data access.

// Real petition data imported from the Yachika Master Excel (Kruti Dev -> Unicode).
import {
  petitions as seedPetitions,
  members,
  districts,
  departments
} from '../data/imported.js'
import { subCommittees } from '../data/seed.js'

const KEY = 'yachika.petitions.v2'
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

// ---- low-level persistence -------------------------------------------------
function uuid() {
  if (crypto?.randomUUID) return crypto.randomUUID()
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function nowIso() {
  return new Date().toISOString()
}

function readAll() {
  const raw = localStorage.getItem(KEY)
  if (!raw) {
    const seeded = seedPetitions.map((p) => ({
      ...p,
      id: uuid(),
      createdAt: nowIso(),
      updatedAt: nowIso(),
      createdBy: 'seed',
      updatedBy: 'seed'
    }))
    localStorage.setItem(KEY, JSON.stringify(seeded))
    return seeded
  }
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function writeAll(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

// Wipe and re-seed (handy for demos).
export function resetStore() {
  localStorage.removeItem(KEY)
  return readAll()
}

// ---- lookups ---------------------------------------------------------------
export const lookups = { members, districts, departments, subCommittees }

// ---- meeting-date helpers --------------------------------------------------
export function emptyMeetingDates() {
  return ROMAN.map((label) => ({ label, date: '', note: '' }))
}

export function nextEmptyMeetingIndex(meetingDates = []) {
  return meetingDates.findIndex((m) => !m.date)
}

export function allMeetingSlotsFilled(meetingDates = []) {
  return meetingDates.length >= 10 && meetingDates.every((m) => m.date)
}

// ---- read ------------------------------------------------------------------
export function getById(id) {
  return readAll().find((p) => p.id === id) || null
}

function matchesFilters(p, f) {
  const eq = (a, b) => String(a ?? '').toLowerCase() === String(b ?? '').toLowerCase()
  const has = (a, b) => String(a ?? '').toLowerCase().includes(String(b ?? '').toLowerCase())

  if (f.petitionNo && !has(p.petitionNo, f.petitionNo)) return false
  if (f.year && String(p.year) !== String(f.year)) return false
  if (f.memberName && !eq(p.memberName, f.memberName)) return false
  if (f.constituency && !has(p.constituency, f.constituency)) return false
  if (f.district && !eq(p.district, f.district)) return false
  if (f.department && !eq(p.department, f.department)) return false
  if (f.status && !eq(p.status, f.status)) return false
  if (f.overallStatus && !eq(p.overallStatus, f.overallStatus)) return false
  if (f.subCommittee && !eq(p.subCommittee, f.subCommittee)) return false

  if (f.admissionDateFrom && (!p.admissionDate || p.admissionDate < f.admissionDateFrom)) return false
  if (f.admissionDateTo && (!p.admissionDate || p.admissionDate > f.admissionDateTo)) return false
  if (f.forwardedDateFrom && (!p.forwardedDate || p.forwardedDate < f.forwardedDateFrom)) return false
  if (f.forwardedDateTo && (!p.forwardedDate || p.forwardedDate > f.forwardedDateTo)) return false

  if (f.q) {
    const blob = `${p.subject || ''} ${p.actionTakenReport || ''}`.toLowerCase()
    if (!blob.includes(String(f.q).toLowerCase())) return false
  }
  return true
}

// list/search with filters (AND logic), sorting and pagination.
export function search(filters = {}, opts = {}) {
  const { page = 1, pageSize = 10, sortBy = 'serialNo', sortDir = 'asc' } = opts
  let rows = readAll().filter((p) => matchesFilters(p, filters))

  rows.sort((a, b) => {
    let av = a[sortBy]
    let bv = b[sortBy]
    if (typeof av === 'string') av = av.toLowerCase()
    if (typeof bv === 'string') bv = bv.toLowerCase()
    if (av == null) av = ''
    if (bv == null) bv = ''
    if (av < bv) return sortDir === 'asc' ? -1 : 1
    if (av > bv) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  const total = rows.length
  const start = (page - 1) * pageSize
  const items = rows.slice(start, start + pageSize)
  return { items, total, page, pageSize }
}

// ---- validation ------------------------------------------------------------
// Mirrors the "required" fields from the spec data model.
export function validate(record) {
  const errors = {}
  if (!record.petitionNo?.trim()) errors.petitionNo = 'याचिका संख्या आवश्यक है'
  if (!record.year || String(record.year).length !== 4) errors.year = '4 अंकों का वर्ष आवश्यक है'
  if (!record.subject?.trim()) errors.subject = 'याचिका का विवरण आवश्यक है'
  if (!record.status) errors.status = 'याचिका की स्थिति आवश्यक है'
  if (!record.overallStatus) errors.overallStatus = 'स्थिति आवश्यक है'
  return errors
}

// ---- write -----------------------------------------------------------------
function nextSerialNo(list) {
  return list.reduce((max, p) => Math.max(max, Number(p.serialNo) || 0), 0) + 1
}

export function create(record, username = 'unknown') {
  const errors = validate(record)
  if (Object.keys(errors).length) {
    const err = new Error('Validation failed')
    err.fields = errors
    throw err
  }
  const list = readAll()
  const item = {
    ...record,
    id: uuid(),
    serialNo: record.serialNo || nextSerialNo(list),
    year: Number(record.year),
    meetingDates: record.meetingDates?.length ? record.meetingDates : emptyMeetingDates(),
    createdAt: nowIso(),
    updatedAt: nowIso(),
    createdBy: username,
    updatedBy: username
  }
  list.push(item)
  writeAll(list)
  return item
}

export function update(id, record, username = 'unknown') {
  const errors = validate(record)
  if (Object.keys(errors).length) {
    const err = new Error('Validation failed')
    err.fields = errors
    throw err
  }
  const list = readAll()
  const idx = list.findIndex((p) => p.id === id)
  if (idx === -1) throw new Error('याचिका नहीं मिली')
  const merged = {
    ...list[idx],
    ...record,
    id,
    year: Number(record.year),
    updatedAt: nowIso(),
    updatedBy: username
  }
  list[idx] = merged
  writeAll(list)
  return merged
}

export function patchStatus(id, overallStatus, username = 'unknown') {
  const list = readAll()
  const idx = list.findIndex((p) => p.id === id)
  if (idx === -1) throw new Error('याचिका नहीं मिली')
  list[idx] = { ...list[idx], overallStatus, updatedAt: nowIso(), updatedBy: username }
  writeAll(list)
  return list[idx]
}

export function patchMeetingDate(id, { date, note }, username = 'unknown') {
  const list = readAll()
  const idx = list.findIndex((p) => p.id === id)
  if (idx === -1) throw new Error('याचिका नहीं मिली')
  const md = (list[idx].meetingDates && list[idx].meetingDates.length)
    ? [...list[idx].meetingDates]
    : emptyMeetingDates()
  const slot = nextEmptyMeetingIndex(md)
  if (slot === -1) throw new Error('सभी 10 बैठक तिथियां भरी जा चुकी हैं')
  md[slot] = { label: ROMAN[slot], date, note: note || '' }
  list[idx] = { ...list[idx], meetingDates: md, updatedAt: nowIso(), updatedBy: username }
  writeAll(list)
  return list[idx]
}

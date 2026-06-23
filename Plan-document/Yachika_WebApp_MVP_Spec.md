# Yachika Tracking System — MVP Build Spec (Prompt for Coding Agent)

## 0. Context for the coding agent

This app replaces a manual Excel register used by the UP Vidhan Sabha (Legislative
Assembly) Secretariat's Petition Committee (याचिका समिति) to track citizen petitions
(याचिका) submitted through MLAs, forwarded to government departments, and followed
up until disposed. Today this is a single giant Excel file with no formulas, no
validation, and no live reporting — everything is hand-typed and hand-tallied.

Build a **functional MVP web app** that replaces the Excel entry/lookup workflow with:
a login wall, a data entry form, an update form, and a searchable report view with
inline row actions. No real database yet — use a JSON file as the data store.

Build the **complete, runnable application** — not a prototype outline. Include seed
data, a README with exact run instructions, and make sure every page in section 4
actually works end to end.

---

## 1. Tech stack

- **Backend:** Node.js + Express
- **Frontend:** React (Vite, plain JS or TS — agent's choice), talking to the backend over REST/JSON
- **Persistence:** A JSON file on disk (`server/data/petitions.json`) is the canonical
  store, read/written by the backend on every change. The React frontend may also use
  local storage for short-term UI convenience (e.g., remembering last search filters),
  but it must never be the source of truth for record data — the backend JSON file is.
- **No database** (no Postgres/MySQL/Mongo) in this MVP. Structure the backend's data
  access behind a small module (e.g. `server/store/petitionStore.js`) so swapping the
  JSON file for a real DB later only touches that one module.

---

## 2. Data model

### 2.1 Petition record (core entity)

This is the central record, modeled directly on the existing Excel register columns.
All Hindi-labeled fields below are the field's real-world meaning — store them with
plain English keys in JSON, but show Hindi (or bilingual) labels in the UI.

| Field key            | Hindi label (UI)              | Type                  | Notes |
|-----------------------|--------------------------------|-----------------------|-------|
| `id`                 | —                              | string (UUID)         | system-generated, never shown as editable |
| `serialNo`           | क्रमांक                        | number                 | sequential display number |
| `petitionNo`         | याचिका संख्या                  | string                 | required |
| `year`               | वर्ष                           | number (4-digit)       | required |
| `fileNo`             | कम्प्यूटर / फाइल संख्या          | string                 | optional |
| `subject`            | याचिका का विवरण                | long text (textarea)   | required |
| `memberName`         | प्रस्तुतकर्ता सदस्य (विधायक)    | string, lookup         | from Members master list |
| `constituency`       | विधान सभा क्षेत्र               | string, lookup         | from Constituency master list |
| `district`           | जनपद                           | string, lookup         | from District master list |
| `status`             | याचिका की स्थिति                | enum: `ग्राह्य` (Admitted) / `अग्राह्य` (Rejected) / `विचाराधीन` (Under review) | required |
| `admissionDate`      | ग्राह्यता की तिथि               | date                   | shown when status = Admitted |
| `presentedDate`      | उपस्थापित करने की तिथि          | date                   | |
| `department`         | संबंधित विभाग का नाम            | string, lookup         | from Department master list |
| `departmentCode`     | विभाग कोड                       | string                 | auto-filled from department lookup, editable |
| `forwardedDate`      | विभाग प्रेषण तिथि                | date                   | date the petition was sent to the department |
| `actionTakenReport`  | आख्या                          | long text (textarea)   | department's reply / action-taken note |
| `meetingDates`       | विभागीय बैठक तिथियां (I–X)       | array of up to 10 date entries, each `{ label: "I".."X", date, note }` | "Add Date" action appends the next entry in this list |
| `overallStatus`      | स्थिति                          | enum: `लंबित` (Pending) / `निस्तारित` (Disposed) | required, drives the "Change Status" action |
| `subCommittee`       | उप समिति                        | string                 | optional |
| `remarks`            | अन्य टिप्पणी                    | text                   | optional, freeform |
| `createdAt`          | —                              | ISO datetime           | system-generated |
| `updatedAt`          | —                              | ISO datetime           | system-generated, bumped on every edit |
| `createdBy` / `updatedBy` | —                          | string (username)      | from session/login |

### 2.2 Master lookup lists (static for MVP)

These are NOT full CRUD-managed master tables yet (that comes in the full app later).
For the MVP, seed them as static JSON files the app reads on startup:

- `server/data/members.json` — `[{ id, name, constituency, district }]`
- `server/data/districts.json` — `[{ id, name }]`
- `server/data/departments.json` — `[{ id, name, code }]`

Seed each with ~15–20 representative entries (use plausible UP district/department
names) so the entry form's dropdowns aren't empty. Selecting a member in the entry
form should auto-fill constituency + district; selecting a department should
auto-fill department code.

### 2.3 Users (for login)

`server/data/users.json` — `[{ id, username, passwordHash, displayName }]`.
Single role for this MVP (no permission tiers) — login only gates access to the app;
every logged-in user can do everything. Seed 2–3 demo users. Hash passwords with
bcrypt; never store plaintext.

---

## 3. Backend API

Simple REST API, JSON in/out. Suggested routes:

- `POST /api/auth/login` — `{ username, password }` → sets a session (cookie/JWT,
  agent's choice) → `{ token, user: { id, username, displayName } }`
- `POST /api/auth/logout`
- `GET /api/me` — returns current logged-in user (used to protect frontend routes)
- `GET /api/petitions` — list/search. Accept query params for **every** field in 2.1
  that makes sense to filter on: `petitionNo, year, memberName, constituency,
  district, department, status, overallStatus, subCommittee, admissionDateFrom,
  admissionDateTo, forwardedDateFrom, forwardedDateTo, q` (free-text search across
  subject/actionTakenReport). All filters are optional and combinable (AND logic).
  Support pagination (`page`, `pageSize`) and sorting (`sortBy`, `sortDir`).
- `GET /api/petitions/:id` — single record
- `POST /api/petitions` — create (entry form submit)
- `PUT /api/petitions/:id` — full update (update form submit)
- `PATCH /api/petitions/:id/status` — quick status change (used by the report
  table's "Change Status" button) — body `{ overallStatus }`
- `PATCH /api/petitions/:id/meeting-date` — quick "Add Date" action — body
  `{ date, note }`, appends the next available `meetingDates` slot (I, II, III…
  up to X; reject/disable the action once all 10 are filled)
- `GET /api/lookups/members`, `/api/lookups/districts`, `/api/lookups/departments`
  — return the static master lists for dropdown population

All write routes require an authenticated session. Validate required fields server-side
(don't trust the frontend alone) and return 400 with a clear error message on failure.

---

## 4. Frontend pages

### 4.1 Login page
Username + password form. On success, redirect to the Reports/Search page (make
that the default landing page after login, since search is the most common task).
Show a clear error on bad credentials. Persist session via token in local
storage/cookie so refresh doesn't log the user out.

### 4.2 Entry form ("New Petition")
A form covering every field in section 2.1 except system fields. Layout suggestions:
- Group into sections: Petition Details, Member/Location, Status & Dates,
  Department & Forwarding, Action Taken.
- Dropdowns (populated from the lookup APIs) for member, district, department,
  status, overallStatus, subCommittee.
- Date pickers for all date fields.
- `subject` and `actionTakenReport` as multi-line textareas.
- Client-side validation matching the "required" fields in 2.1, with inline error
  messages — do not let the form submit with missing required fields.
- On submit, `POST /api/petitions`, then show a success message and either clear
  the form or navigate to the report view filtered to the new record.

### 4.3 Update form ("Edit Petition")
Same field set as the entry form, pre-populated via `GET /api/petitions/:id`.
Reached either by direct URL (`/petitions/:id/edit`) or via the "Update" action
button in the report table (section 4.4). Submits via `PUT /api/petitions/:id`.
Show the existing `meetingDates` history (read-only list of I–X entries already
filled) above the editable fields.

### 4.4 Reports / Search page (this is the primary screen)
- A filter panel at the top covering all the searchable fields from the
  `GET /api/petitions` query params (section 3). Support partial/combination
  search — e.g., department + year + status all together, or just one field alone.
  Include a free-text search box for subject/action-taken text.
- A "Search" button runs the filtered query; also support "Clear filters."
- Results render as a **data table styled like the Excel register** — same kind of
  dense, multi-column grid, with a fixed/sticky header row, horizontal scroll for
  the many columns, and zebra striping for readability. Columns shown: serialNo,
  petitionNo, year, subject (truncated with tooltip/expand), memberName, district,
  department, status, overallStatus, forwardedDate, and an Actions column.
- Each row's **Actions column** has three buttons:
  - **Update** — navigates to the update form (4.3) for that row.
  - **Change Status** — opens a small modal/dropdown to set `overallStatus`
    (लंबित/निस्तारित) and calls `PATCH /api/petitions/:id/status` without leaving
    the page; table row updates in place on success.
  - **Add Date** — opens a small modal to enter a date (+ optional note) and calls
    `PATCH /api/petitions/:id/meeting-date`; disabled/greyed out once all 10
    meeting-date slots (I–X) are filled.
- Pagination controls at the bottom (consistent with `page`/`pageSize` from the API).
- Show a result count ("42 records found").

---

## 5. Non-functional requirements

- **Unicode Hindi throughout** — all stored and displayed text must be proper
  Unicode Devanagari (UTF-8), not a legacy font encoding. This is a clean rebuild,
  so there's no legacy-font data to migrate; just make sure forms/inputs/storage
  all handle Devanagari input correctly (no encoding bugs, correct font in the UI).
- **Date format:** store as ISO (`YYYY-MM-DD`) in JSON; display as `DD-MM-YYYY` in
  the UI (matches the Excel register's date convention).
- **Responsive enough** to use on a laptop browser at minimum; mobile is not a
  priority for this MVP.
- **Error handling:** API errors surface as readable messages in the UI, not raw
  stack traces or silent failures.
- **Seed data:** include ~15–20 realistic seed petition records (mixed years,
  departments, statuses) so the report/search page has something to demo
  immediately after setup — don't ship with an empty dataset.

---

## 6. Deliverables expected from the coding agent

1. A working Node/Express backend (`/server`) implementing section 3, reading/
   writing `server/data/petitions.json` and the lookup/user JSON files.
2. A working React frontend (`/client`) implementing all four pages in section 4.
3. Seed data files as described in 2.2, 2.3, and the non-functional requirements.
4. A root `README.md` with exact install/run instructions for both server and
   client (e.g., `npm install && npm run dev` for each), plus demo login
   credentials.
5. Basic input validation on both frontend and backend for all required fields.

**Do not** add authentication roles/permissions beyond a single logged-in tier,
and do not wire up a real database — both are explicitly out of scope for this
MVP per the spec above.

# याचिका ट्रैकिंग प्रणाली — Yachika Tracking System (MVP Demo)

A web app that replaces the manual Excel register used by the **UP Vidhan Sabha
Secretariat's Petition Committee (याचिका समिति)** to track citizen petitions
(याचिका) — from submission via an MLA, to forwarding to a government department,
through follow-up meetings, to disposal.

> **This build is the React-only demo** chosen for the MVP. There is **no Node
> backend and no database**. Data lives in the browser's `localStorage`, seeded
> on first load. Login is cosmetic (not secure). The data-access layer
> (`src/lib/store.js`) is written to mirror the spec's REST API shape, so a real
> Node/Express + JSON-file (or database) backend can be added later by swapping
> only that one module for `fetch()` calls.

---

## Run it

Requires **Node.js 18+** (tested on Node 20).

```bash
npm install
npm run dev
```

Vite prints a local URL (default **http://localhost:5173**) and opens it
automatically.

To build a static production bundle:

```bash
npm run build
npm run preview
```

The `dist/` output is fully static and can be hosted on any static host
(Netlify, GitHub Pages, S3, etc.).

---

## Demo login credentials

| Username   | Password      | Display name           |
|------------|---------------|------------------------|
| `admin`    | `admin123`    | मुख्य सचिव कार्यालय     |
| `clerk`    | `clerk123`    | समिति लिपिक            |
| `operator` | `operator123` | डेटा ऑपरेटर            |

Any logged-in user can do everything (single role, per the spec).

---

## What's included (maps to the spec)

- **Login page** — gates the app; session persists across refresh via
  `localStorage`. Lands on the Reports/Search page.
- **Reports / Search page (primary screen)** —
  - Filter panel covering याचिका संख्या, वर्ष, सदस्य, जनपद, विभाग, याचिका की
    स्थिति, स्थिति, उप समिति, admission/forwarded date ranges, and free-text
    search over विवरण/आख्या. Filters combine with AND logic. "खोजें" /
    "फ़िल्टर साफ़ करें".
  - Dense, Excel-register-style data table: sticky header, horizontal scroll,
    zebra striping, sortable क्रमांक / याचिका सं. / वर्ष, result count, and
    pagination.
  - Per-row **Actions**: **अपडेट** (edit form), **स्थिति बदलें** (change
    लंबित/निस्तारित inline via modal), **तिथि जोड़ें** (append next meeting
    date I–X; disabled once all 10 slots are filled).
- **New Petition form** — every editable field from the data model, grouped into
  sections, with dropdowns from the master lists, date pickers, textareas, and
  client-side validation of required fields. Selecting a member auto-fills
  constituency + district; selecting a department auto-fills the department code.
- **Edit Petition form** — same fields, pre-populated; shows the read-only
  meeting-date (I–X) history above the editable fields.
- **कार्यसूची / Agenda view** — pick a department + meeting date (+ status) and
  it renders the committee meeting agenda in the exact format of the official
  printed कार्यसूची (centred headers → department → "बैठक की कार्यसूची दिनांक …",
  then the bordered क्र0सं0 / याचिका / कम्प्यू0सं0 / विवरण / सदस्य / अन्य विवरण
  table). The "अन्य विवरण" note is auto-built from each petition's last meeting
  date. Prints as **US-Letter portrait** matching the source document.

### Non-functional
- **Unicode Devanagari** throughout (UTF-8), with Devanagari-first font stack.
- Dates stored as ISO (`YYYY-MM-DD`), displayed as `DD-MM-YYYY`.
- **164 real petition records** imported from the official Yachika Master Excel
  (see below), spanning 2012–2026, with derived master lists (23 departments,
  57 districts, 103 members) and 3 demo users.
- Readable error/validation messages in the UI.

---

## Real data import (Kruti Dev → Unicode)

The seed data in `src/data/imported.js` is **generated from the real register**
(`~/Downloads/Yachika Master file feb 2026.xlsx`, sheet `DP WISE LIST feb 26`).
That workbook stores Hindi in the **legacy Kruti Dev 010 font** (non-Unicode),
so a converter was written to migrate it:

- `scripts/krutidev.mjs` — a Kruti Dev 010 → Unicode Devanagari converter
  (glyph map + short-`i` matra and reph re-ordering). Run `node scripts/krutidev.mjs`
  to execute its self-test (validated against 18 known decodings). Coverage on
  real subjects is ~98% clean.
- `scripts/import.mjs` — parses the Excel **programmatically** (no data ever
  loaded by hand), converts the Hindi text fields, parses/normalises dates and
  statuses, takes a **stratified sample of up to 12 petitions per year**, and
  writes `src/data/imported.js`.

To regenerate (requires the Excel at the path above and the `xlsx` dev dep):

```bash
npm install
node scripts/import.mjs
```

> Only text fields are converted; numeric/date cells are parsed directly. Cells
> that are already Unicode in the source are passed through untouched. The full
> register has ~13,500 rows — the app imports a representative sample because a
> browser/localStorage demo isn't meant to hold the entire dataset (that's a job
> for the Node backend in the original spec).

---

## Project structure

```
index.html
vite.config.js
src/
  main.jsx              app entry (router + auth provider)
  App.jsx               routes + protected-route guard
  index.css            all styling (Excel-register look)
  data/seed.js         master lists + demo users + seed petitions
  lib/
    store.js           localStorage data store (mirrors spec API shape)
    auth.jsx           cosmetic auth context (localStorage session)
    format.js          date + text display helpers
  components/
    Layout.jsx         top bar + nav shell
    Modal.jsx          generic modal
    ChangeStatusModal.jsx
    AddDateModal.jsx
  pages/
    Login.jsx
    Reports.jsx        primary search/report screen
    PetitionForm.jsx   shared New + Edit form
```

---

## Resetting demo data

The Reports page has a **"डेटा रीसेट"** button that wipes `localStorage` and
re-seeds the original sample data. (You can also clear site data in your browser
dev tools.)

---

## Upgrading to the full stack later

The spec's real target is Node + Express with a JSON file
(`server/data/petitions.json`) and bcrypt-hashed users. To get there:

1. Build the Express API from spec section 3.
2. Replace the bodies of the functions in `src/lib/store.js` with `fetch()`
   calls to those endpoints (the function signatures already match).
3. Replace `src/lib/auth.jsx`'s `login` with a real `POST /api/auth/login`.

No page/component code should need to change.

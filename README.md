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

### Non-functional
- **Unicode Devanagari** throughout (UTF-8), with Devanagari-first font stack.
- Dates stored as ISO (`YYYY-MM-DD`), displayed as `DD-MM-YYYY`.
- ~18 seed petition records (mixed years 2014–2022, departments, statuses) plus
  master lists (18 districts, 16 departments, 18 members) and 3 demo users.
- Readable error/validation messages in the UI.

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

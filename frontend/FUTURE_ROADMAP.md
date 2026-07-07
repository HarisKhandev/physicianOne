# PhysicianOne — Future Roadmap

Features built but **hidden from MVP v1.0 navigation**. All route files remain; access via direct URL or set `NEXT_PUBLIC_MVP_MODE=false`.

---

## Practice Management (Full Tree)

Consolidated into **Appointments** for MVP. Full module at `/doctor/practice/*`:

- Hospitals, Clinics, Departments, Consultation Types
- Availability Rules, Weekly Schedule, Exceptions
- Blocked Time, Leaves, Holidays, Ramadan adjustments
- Capacity rules, Pricing
- Slot Management sub-nav (Hospital, Clinic, Daily, Weekly, Manual, Generator, Exceptions, Booked, Cancelled, Waiting)
- Slot Engine (`/doctor/practice/appointment-engine`)
- WhatsApp Templates, Notification Rules, Announcements
- Practice Analytics, Practice Settings

**Redirect:** `/doctor/practice` → `/doctor/appointments`

---

## Advanced Slot Operations

Retained in `slotEngine` and `/doctor/practice/slots/*` but removed from primary UI:

- Merge slots
- Split slots
- Move slots
- Bulk exception handling
- Multi-level slot sub-navigation

**MVP entry:** `SimpleSlotCreator` at `/doctor/appointments/create-slots`

---

## Clinical EMR-Style Modules

- Medical Records CRUD
- Prescriptions CRUD
- Laboratory Reports CRUD
- Files / document management
- Doctor Tasks
- Duplicate Calendar (`/doctor/calendar`)

---

## Analytics & Insights

- `/doctor/analytics`
- `/doctor/practice/analytics`
- Disease distribution, revenue trends, hospital utilization dashboards

---

## Content & CMS (Doctor)

- Articles management
- Research publications
- Educational videos (separate from Academy)
- Doctor notifications inbox

---

## Education Legacy Paths

- Courses & Certificates (`/doctor/education/courses`, `/doctor/education/certificates`)
- Full CRUD with archived routes

**Redirects (list pages only):**
- `/doctor/education` → `/doctor/academy`
- `/doctor/education/lectures` → `/doctor/academy/lectures`
- `/doctor/education/mcqs` → `/doctor/academy/mcqs`
- `/doctor/education/assignments` → `/doctor/academy/assignments`
- `/doctor/education/certificates` → `/doctor/academy/results`

Detail/edit routes under `/doctor/education/*` remain accessible by URL.

---

## Admin Portal

- `/admin` — users, roles, audit logs (placeholder)
- Removed from command palette in MVP mode

---

## Patient Portal (Deferred)

- Messages / inbox
- Medical history timeline
- Prescriptions & reports download
- Invoices & billing
- Emergency contacts
- Notification preferences (advanced)

---

## Student Portal (Deferred)

- Courses hub & enrollment
- Leaderboard
- Certificates
- Announcements, Downloads, Bookmarks
- Side course navigation panel

---

## Public Website (Deferred Sections)

- Gallery (`/gallery`)
- Standalone publications block
- Map section (merged into Contact)
- Fees/schedule as separate sections (info in FAQ & Hospitals)

---

## Roles Not in MVP

- Receptionist panel
- Hospital administrator
- Staff coordination
- Teaching assistant grading UI

---

## Phase Alignment

Per `.ai/40_Project_Roadmap.md`:

| Phase | Features from this doc |
|-------|------------------------|
| Phase 2 — Engagement | Full patient portal, WhatsApp API, basic analytics |
| Phase 3 — Education | Courses, certificates, advanced LMS |
| Phase 4 — Operations | Practice Management depth, CMS workflows |
| Phase 5 — Intelligence | Mobile apps, AI assists, multi-doctor SaaS |

---

*Last updated: MVP v1.0 refactor — 2026-06-29*

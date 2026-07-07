# MVP v1.0 Refactor Changelog

**Project:** PhysicianOne  
**Doctor:** Dr. Mohsin Masud  
**Date:** 2026-06-29

---

## Summary

Refocused the existing HC-DE frontend into **PhysicianOne MVP** — a premium digital practice platform for an individual consultant physician. No routes deleted; navigation, UX, and landing page simplified.

---

## Navigation — Before / After

### Doctor Sidebar

**Before (6 sections, 40+ items):**
- Practice Management (23 items)
- Clinical (10 items)
- Institutions (3 items)
- Education (5 items)
- Content & Insights (5 items)
- Account (2 items)

**After (1 section, 6 items):**
1. Dashboard → `/doctor`
2. Appointments → `/doctor/appointments`
3. Patients → `/doctor/patients`
4. Medical Academy → `/doctor/academy`
5. Profile → `/doctor/profile`
6. Settings → `/doctor/settings`

### Patient Sidebar

**Before:** 8 care + 3 communication + 2 account = 13 items  
**After:** 4 care + 2 account = 6 items

### Student Sidebar

**Before:** 7 learning + 4 resources = 11 items  
**After:** 5 learning + 1 account = 6 items

### Command Palette

**Before:** 30 commands including admin, practice, analytics, EMR routes  
**After:** 16 MVP commands (no admin)

---

## Routes

### Active (MVP nav)

| Module | Routes |
|--------|--------|
| Appointments | `/doctor/appointments/calendar`, `create-slots`, `booked`, `completed`, `cancelled`, `waiting-list` |
| Academy | `/doctor/academy/lectures`, `mcqs`, `assignments`, `results` |
| Broadcast | `/doctor/broadcast` (dashboard quick action) |

### Hidden (still accessible via URL)

- `/doctor/practice/*` — 27+ practice routes
- `/doctor/education/*` — full education CRUD
- `/doctor/medical-records`, `prescriptions`, `laboratory-reports`, `files`, `tasks`, `analytics`, etc.
- `/admin/*`
- Patient: messages, medical-history, prescriptions, reports, invoices
- Student: courses, leaderboard, certificates, announcements, downloads, bookmarks

### Redirects (`next.config.mjs`)

- `/doctor/practice` → `/doctor/appointments`
- `/doctor/education` → `/doctor/academy`
- `/doctor/education/lectures|mcqs|assignments` → academy equivalents
- `/doctor/education/certificates` → `/doctor/academy/results`

---

## Features Moved to Future Roadmap

**Count: 84+ route groups/pages** — see `FUTURE_ROADMAP.md`

Highlights:
- Full Practice Management tree
- Advanced slot merge/split/move
- EMR-style clinical modules
- Standalone analytics
- Admin portal nav
- Student courses/leaderboard/certificates
- Patient messaging & billing

---

## Simplified Workflows

### Create Slots (`SimpleSlotCreator`)

10-step wizard: Hospital → Clinic → Date → Session → Start → End → Duration → Generate → Preview → Save  
Wires to `saveManualSlot` / slot engine. Replaces complex manual + generator entry for MVP.

### Appointments Module

Internal tabs replace 11-item slot sub-nav and separate practice calendar link.

### Broadcast WhatsApp

Audience selector: All Patients, By Hospital, Today's Patients, Selected Patients + Preview + Send (demo toast).

### Doctor Dashboard

Shows: today's appointments, patients today, available slots, upcoming lectures, 6 quick actions.

---

## Landing Page Sections

**Before:** 20+ sections (biography, degrees, awards, achievements, clinics, schedule, fees, gallery, publications, map, etc.)

**After (12 focused sections):**
1. Hero — editorial headline, Book Appointment CTA
2. About Doctor — bio, qualifications, research interests
3. Professional Journey — timeline
4. Hospitals & Clinics
5. Medical Services (+ Executive Consultation, Chronic Disease)
6. Why Choose Dr. Mohsin Masud
7. Patient Testimonials (Pakistani demo data)
8. Medical Education
9. Health Articles
10. FAQ
11. Contact
12. Footer (via site layout)

**Design:** Calmer hero (reduced gradients/glass), larger spacing, PhysicianOne branding.

---

## Pakistan Context Verified

- Dr. Mohsin Masud throughout `content/public/doctor.json`
- Hospitals: Hameed Latif, Mid City, Doctors Hospital Lahore, etc.
- PKR fees, +92 phones in contact/broadcast previews
- Pakistani patient names in testimonials

---

## Files Changed (summary)

| Area | Files |
|------|-------|
| Navigation | `constants/navigation.js`, `constants/mvpMode.js` |
| Doctor | `DoctorOverview.js`, `DoctorBroadcast.js`, `SimpleSlotCreator.js`, `AppointmentsFilteredList.js`, `DoctorLayout.js` |
| Appointments routes | `appointments/layout.js`, 6 tab pages, redirect on index |
| Academy routes | `academy/layout.js`, 4 tab pages + new forms |
| Patient/Student | `PatientLayout.js`, `StudentLayout.js` |
| Public | `page.js`, 4 new sections, `HeroSection.js`, `services.json` |
| Config | `next.config.mjs` redirects |
| Sidebar | `CollapsibleSidebar.js` parent-route active state |
| Docs | `MVP_V1_AUDIT.md`, `FUTURE_ROADMAP.md`, this file |

---

## Environment

```bash
# MVP navigation (default)
NEXT_PUBLIC_MVP_MODE=true

# Restore full legacy nav for dev
NEXT_PUBLIC_MVP_MODE=false
```

---

## Build

Run: `npm run build -- --webpack`

**Status: PASSED** (Next.js 16.2.9 webpack — 179 pages, compiled successfully)

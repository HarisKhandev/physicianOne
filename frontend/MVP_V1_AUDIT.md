# PhysicianOne MVP v1.0 — Feature Audit

**Date:** 2026-06-29  
**Product:** PhysicianOne — Premium Digital Practice Platform for Dr. Mohsin Masud  
**Scope:** Individual consultant physician (not hospital ERP, not full LMS)

---

## Core MVP (visible in navigation)

| Feature | Route | Portal |
|---------|-------|--------|
| Dashboard | `/doctor` | Doctor |
| Appointments (tabs) | `/doctor/appointments/*` | Doctor |
| — Calendar | `/doctor/appointments/calendar` | Doctor |
| — Create Slots | `/doctor/appointments/create-slots` | Doctor |
| — Booked | `/doctor/appointments/booked` | Doctor |
| — Completed | `/doctor/appointments/completed` | Doctor |
| — Cancelled | `/doctor/appointments/cancelled` | Doctor |
| — Waiting List | `/doctor/appointments/waiting-list` | Doctor |
| Patients | `/doctor/patients` | Doctor |
| Medical Academy (tabs) | `/doctor/academy/*` | Doctor |
| — Lectures | `/doctor/academy/lectures` | Doctor |
| — MCQs | `/doctor/academy/mcqs` | Doctor |
| — Assignments | `/doctor/academy/assignments` | Doctor |
| — Results | `/doctor/academy/results` | Doctor |
| Profile | `/doctor/profile` | Doctor |
| Settings | `/doctor/settings` | Doctor |
| Broadcast WhatsApp | `/doctor/broadcast` (quick action) | Doctor |
| Patient Dashboard | `/patient` | Patient |
| Patient Appointments / Book / History | `/patient/appointments/*` | Patient |
| Patient Profile & Settings | `/patient/profile`, `/patient/settings` | Patient |
| Student Lectures / MCQs / Assignments / Results | `/student/*` | Student |
| Public landing (12 sections) | `/` | Public |
| Appointment booking flow | `/patient/appointments/book` | Patient |

**Count: 18 core MVP surface areas**

---

## Future Feature (hidden from nav, routes preserved)

| Category | Routes (examples) | Count |
|----------|-------------------|-------|
| Practice Management tree | `/doctor/practice/*` (27+ routes) | 27+ |
| Clinical extras | medical-records, prescriptions, lab-reports, files, tasks, calendar | 7 |
| Institutions CRUD | `/doctor/hospitals`, `/doctor/clinics` | 2 |
| Education legacy | `/doctor/education/*` (redirects list pages) | 25 |
| Content & CMS | articles, research, videos, analytics, notifications | 5 |
| Admin portal | `/admin/*` | 3 |
| Patient non-MVP | messages, medical-history, prescriptions, reports, invoices, emergency | 7 |
| Student non-MVP | courses, leaderboard, certificates, announcements, downloads, bookmarks | 6 |
| Public extras | `/gallery`, publications section | 2 |

**Total hidden from MVP nav: ~84 route groups/pages** (documented in `FUTURE_ROADMAP.md`)

---

## Unnecessary Complexity (hidden/simplified)

| Item | Action |
|------|--------|
| Slot sub-nav (11 tabs) | Hidden; merged into Appointments module |
| Merge/split/move slots | Hidden from primary UI; engine retained |
| Practice Management sidebar section | Hidden |
| Duplicate doctor dashboards (`/doctor` vs `/doctor/practice`) | Practice redirects to Appointments |
| Admin in command palette | Removed from MVP palette |
| Receptionist / staff / hospital admin roles | Out of product scope |
| Glass/gradient-heavy public UI | Reduced on hero; editorial spacing |
| CRM-style patient nav | Simplified to list + details |

---

## Self-Review Gate

> For each visible feature: "Will Dr. Mohsin Masud use this every week?"

All six doctor sidebar items + broadcast quick action + patient booking + student learning paths pass this test.

---

## Build & Env

- `NEXT_PUBLIC_MVP_MODE=false` restores full legacy navigation for development
- Default: MVP mode ON

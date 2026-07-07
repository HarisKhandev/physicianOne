# PhysicianOne Demo Ecosystem — Phase 1.7.1 Changelog

**Date:** 2026-06-29  
**Brand:** PhysicianOne — Powered by Dr. Mohsin Masud  
**Locale:** Pakistan (PKR, +92, Lahore/Punjab hospitals)

---

## Summary

Migrated the Healthcare Digital Ecosystem frontend from Indian cardiac demo (Dr. Rajesh Malhotra) to **PhysicianOne** with **Dr. Mohsin Masud** — Consultant Physician, Diabetologist & Gastroenterologist. All demo data uses Pakistani names, cities, hospitals, currency, and phone formats.

---

## Record Counts

| Dataset | File(s) | Count |
|---------|---------|-------|
| Patients | `content/doctor/patients.json` | **100** |
| Doctor appointments | `content/doctor/appointments.json` | **75** |
| Patient appointments | `content/patient/appointments.json` | **16** |
| Hospitals (public) | `content/public/hospitals.json` | **10** |
| Hospitals (doctor extended) | `content/doctor/hospitals.json` | **10** |
| Students | `content/student/students.json` | **40** |
| MCQs (total) | `content/student/mcqs/*.json` | **250** |
| MCQ topics | `content/student/mcqs/index.json` | **6 topics** |
| Assignments | `content/student/assignments.json` | **25** |
| Lectures | `content/student/lectures.json` | **20** |
| Courses | `content/student/courses.json` | **5** |
| Prescriptions | `content/patient/prescriptions.json` | **6** |
| Lab reports | `content/patient/reports.json` | **9** |
| Invoices | `content/patient/invoices.json` | **6** |
| Medical history | `content/patient/history.json` | **6** |
| Messages | `content/patient/messages.json` | **5** |
| Notifications | `content/shared/notifications.json` | **10** |
| WhatsApp previews | `content/shared/whatsapp.json` | **6** |
| Doctor tasks | `content/doctor/tasks.json` | **15** |
| Doctor broadcasts | `content/doctor/broadcasts.json` | **4** |
| Leaderboard entries | `content/student/leaderboard.json` | **15** |
| Certificates | `content/student/certificates.json` | **3** |
| MCQ exam results | `content/student/mcqs.json` (results) | **5** |

---

## Files Created

- `scripts/generate-physicianone-demo-data.js` — Regenerates bulk demo JSON
- `content/doctor/hospitals.json` — Extended hospital data with doctor schedules
- `content/student/students.json` — 40 Pakistani medical students
- `content/shared/whatsapp.json` — WhatsApp conversation previews
- `content/student/mcqs/index.json` — MCQ bank metadata
- `content/student/mcqs/diabetes-mellitus.json` (42)
- `content/student/mcqs/hypertension.json` (42)
- `content/student/mcqs/gastroenterology.json` (42)
- `content/student/mcqs/internal-medicine.json` (42)
- `content/student/mcqs/cardiology-basics.json` (42)
- `content/student/mcqs/emergency-medicine.json` (40)
- `PHYSICIANONE_DEMO_CHANGELOG.md` — This file

---

## Files Updated — Public Brand

- `content/public/site.json` — PhysicianOne branding, `en_PK`, `physicianone.pk`
- `content/public/doctor.json` — Full Dr. Mohsin Masud profile (KEMU, FCPS, specialties)
- `content/public/hospitals.json` — 10 Lahore/Punjab hospitals
- `content/public/contact.json` — Gulberg Lahore address, +92, form, appointment CTA
- `content/public/fees.json` — PKR fees
- `content/public/schedule.json` — Lahore hospital OPD slots
- `content/public/clinics.json` — PhysicianOne Clinic & Teaching Suite
- `content/public/services.json` — Diabetology, gastro, internal medicine
- `content/public/testimonials.json` — Pakistani patient testimonials
- `content/public/articles.json` — Updated slugs & author
- `content/public/publications.json` — JPMA / Pakistan journals
- `content/public/videos.json`, `gallery.json`, `faq.json`

---

## Files Updated — Portals

- `content/doctor/patients.json`, `appointments.json`, `analytics.json`, `tasks.json`, `activity.json`, `broadcasts.json`, `articles.json`
- `content/patient/*` — appointments, prescriptions, reports, invoices, history, messages
- `content/student/*` — courses, lectures, assignments, leaderboard, certificates, mcqs.json (results)
- `content/shared/notifications.json`
- `content/auth/hospitals.json` — 10 Pakistani hospitals for registration

---

## Lib / Service Layer

- `lib/content/student.js` — Topic-based MCQ loading (`getStudentMcqs({ topic, limit })`), Pakistani student profile
- `lib/content/patient.js` — Muhammad Khan demo patient, Lahore address, +92 phones
- `lib/content/shared.js` — `getWhatsAppPreviews()`
- `lib/content/doctor.js` — `getDoctorHospitals()` from `doctor/hospitals.json`

---

## UI / Component Updates (no new routes)

- `components/doctor/DoctorOverview.js` — Dr. Masud greeting
- `components/doctor/DoctorMisc.js` — Profile & settings defaults
- `components/doctor/DoctorBroadcast.js` — WhatsApp preview section
- `components/patient/PatientViews.js` — Book appointment copy
- `components/student/StudentViews.js` — MCQ practice (20), exam (10), hub metadata
- `components/public/sections/*` — Lahore/Punjab subtitles, internal medicine focus
- `components/seo/JsonLd.js` — Lahore, PK address
- `constants/navigation.js` — WORKSPACES → Pakistani hospitals

---

## Pakistan Hospitals Included

1. Hameed Latif Hospital  
2. Mid City Hospital  
3. Niazi Medical Center  
4. Doctors Hospital Lahore  
5. Farooq Hospital  
6. National Hospital  
7. Shaukat Khanum Memorial Cancer Hospital  
8. Services Hospital  
9. Jinnah Hospital  
10. Mayo Hospital  

---

## Performance Notes

- MCQs split into 6 topic files; practice route loads **20** questions via `getStudentMcqs({ limit: 20 })`
- Exam mode loads **10** diabetes-topic questions
- Full MCQ bank (250) available via topic imports; not bundled on every page
- Patient table supports **100** records with client-side pagination in `DataTableWithToolbar`

---

## Regenerate Data

```bash
cd frontend
node scripts/generate-physicianone-demo-data.js
```

Then re-apply manual public brand files if needed (`site.json`, `doctor.json`, `contact.json`).

---

## Build

```bash
npm run build -- --webpack
```

**Status:** Passed (66 static pages generated)

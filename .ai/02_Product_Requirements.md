# 02 — Product Requirements

**Document Version:** 0.1 (Phase 0.1 — Discovery & Definition)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `01_Project_Vision.md`

---

## 1. Purpose

This document translates the project vision into **structured product requirements** — functional, non-functional, constraints, and acceptance criteria at the product level. It improves upon initial stakeholder input by adding missing enterprise capabilities, challenging underspecified areas, and recording assumptions.

**No implementation, technology choices, or API design appear in this document.**

---

## 2. Product Overview

| Attribute | Definition |
|-----------|------------|
| **Product Name (Working)** | Healthcare Digital Ecosystem (HC-DE) |
| **Product Type** | Multi-module enterprise platform |
| **Primary User** | Senior physician (system owner) |
| **Secondary Users** | Patients, students, hospital staff, delegated admins |
| **Deployment Model** | TBD (SaaS vs dedicated — assumption: cloud-hosted, doctor-branded) |

---

## 3. Stakeholders

| Stakeholder | Interest | Influence |
|-------------|----------|-----------|
| Senior Physician | Full platform control, clinical + teaching workflow | High |
| Patients | Easy booking, care visibility, communication | Medium |
| Medical Students / Trainees | Learning, assessment, certification | Medium |
| Hospital Administrators | Schedule alignment, utilization, reporting | Medium |
| Clinic / Reception Staff | Day-to-day appointment operations | Medium |
| Teaching Assistants | Grading, content support | Low–Medium |
| Platform Operations (future) | Uptime, support, compliance | Low (initially internal) |
| Regulators / Auditors | Privacy, consent, record-keeping | External |

---

## 4. Functional Requirements by Domain

Requirements use IDs for traceability: `FR-<DOMAIN>-<NNN>`

### 4.1 Public Website

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-WEB-001 | The system shall present a public-facing website reflecting the doctor's professional brand | Must | Not a template microsite |
| FR-WEB-002 | The website shall list affiliated hospitals with location, hours, and services | Must | Per-hospital pages |
| FR-WEB-003 | The website shall provide clear CTAs to book appointments and access student login | Must | Conversion-oriented |
| FR-WEB-004 | The website shall display doctor credentials, specialties, publications, and testimonials | Should | CMS-driven |
| FR-WEB-005 | The website shall support SEO-friendly URLs, metadata, and structured content | Should | Discoverability |
| FR-WEB-006 | The website shall be accessible (WCAG 2.1 AA target) | Should | Legal and ethical bar |
| FR-WEB-007 | The website shall support multi-language content where configured | Could | Assumption: English + local language |

**Challenge:** A "brochure site" alone fails the ecosystem test. The public site must be the **routing layer** into authenticated modules, not isolated HTML.

---

### 4.2 Doctor Dashboard

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-DOC-001 | The doctor shall have a unified dashboard showing today's appointments across all hospitals | Must | Core value prop |
| FR-DOC-002 | The dashboard shall aggregate patient, student, and operational notifications | Must | Single inbox concept |
| FR-DOC-003 | The doctor shall manage availability templates per hospital | Must | Multi-site scheduling |
| FR-DOC-004 | The doctor shall view and respond to the queue / walk-ins if enabled | Should | Hospital-dependent |
| FR-DOC-005 | The doctor shall access student performance summaries and pending grading tasks | Must | Education oversight |
| FR-DOC-006 | The doctor shall publish announcements to patients, students, or hospital staff | Should | Via CMS + notifications |
| FR-DOC-007 | The doctor shall delegate specific functions to staff via roles | Must | Cannot scale without this |
| FR-DOC-008 | The dashboard shall surface key analytics (appointments, no-shows, course completion) | Should | MVP metrics defined in Analytics |

**Missing (added):** Delegation, unified notification inbox, cross-hospital day view.

---

### 4.3 Patient Portal

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-PAT-001 | Patients shall register and authenticate securely | Must | Identity verification policy TBD |
| FR-PAT-002 | Patients shall book, reschedule, and cancel appointments online | Must | Subject to hospital rules |
| FR-PAT-003 | Patients shall view upcoming and past appointments with hospital context | Must | |
| FR-PAT-004 | Patients shall receive appointment confirmations and reminders | Must | Multi-channel |
| FR-PAT-005 | Patients shall view/download documents shared by the clinic (reports, prescriptions summary) | Should | Not full EMR initially |
| FR-PAT-006 | Patients shall manage communication preferences (WhatsApp, SMS, email) | Must | Consent-based |
| FR-PAT-007 | Patients shall submit pre-visit forms or intake questionnaires | Should | Reduces clinic time |
| FR-PAT-008 | Patients shall view payment status or invoices if billing enabled | Could | Phase 2+ |

**Challenge:** "Patient portal" often becomes scope creep into EMR. **Phase 1 patient record access = appointment-centric + doctor-shared documents**, not comprehensive medical history unless integrated.

---

### 4.4 Student LMS

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-LMS-001 | Students shall enroll in courses or batches defined by the doctor | Must | Cohort-based |
| FR-LMS-002 | Students shall access structured curriculum (modules, lessons, prerequisites) | Must | |
| FR-LMS-003 | Students shall watch video lectures with progress tracking | Must | See Video Learning |
| FR-LMS-004 | Students shall complete MCQs and assignments within the LMS | Must | Integrated assessment |
| FR-LMS-005 | Students shall view grades, feedback, and overall progress | Must | |
| FR-LMS-006 | The system shall support course announcements and discussion (moderated) | Should | Optional forum/Q&A |
| FR-LMS-007 | The system shall issue completion certificates when criteria met | Could | Future |
| FR-LMS-008 | The system shall support live session scheduling (lectures, viva) | Should | Calendar integration |

**Missing (added):** Cohort/batch model, prerequisites, moderated discussion, certificate pathway.

---

### 4.5 Appointment Management

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-APT-001 | The system shall support appointment types (new, follow-up, urgent, telehealth-ready) | Must | |
| FR-APT-002 | The system shall enforce doctor availability per hospital and slot duration | Must | Conflict prevention |
| FR-APT-003 | The system shall prevent double-booking across hospitals | Must | Critical multi-site rule |
| FR-APT-004 | The system shall support waitlists when slots are full | Should | Patient satisfaction |
| FR-APT-005 | The system shall apply cancellation and rescheduling policies | Must | Per hospital config |
| FR-APT-006 | Staff shall check-in patients and mark appointment status | Must | arrived, completed, no-show |
| FR-APT-007 | The system shall block slots for doctor leave, surgery, or teaching | Must | |
| FR-APT-008 | The system shall support recurring availability patterns | Should | Weekly templates |

**Challenge:** Without **cross-hospital conflict detection**, multi-hospital scheduling will fail in production.

---

### 4.6 Hospital Management

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-HOS-001 | The system shall register multiple hospitals as practice contexts | Must | |
| FR-HOS-002 | Each hospital shall have address, contact, timezone, working hours, and branding | Must | |
| FR-HOS-003 | Each hospital shall define departments, rooms, or consultation locations | Should | |
| FR-HOS-004 | Each hospital shall assign staff users with hospital-scoped permissions | Must | |
| FR-HOS-005 | Each hospital shall configure appointment rules (lead time, max daily patients) | Must | |
| FR-HOS-006 | Hospital admins shall view utilization and appointment reports | Should | Analytics tie-in |
| FR-HOS-007 | The system shall support hospital-specific fee structures | Could | If billing enabled |

**Clarification:** Hospitals are **contexts within the doctor's ecosystem**, not independent SaaS tenants competing for the same calendar.

---

### 4.7 WhatsApp Communication

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-WA-001 | The system shall send templated WhatsApp messages for appointment events | Must | Confirm, remind, cancel |
| FR-WA-002 | Patients shall opt in/out of WhatsApp communications with audit trail | Must | Regulatory requirement |
| FR-WA-003 | Staff shall not send ad-hoc PHI via WhatsApp from personal devices through platform guidance | Must | Policy + template enforcement |
| FR-WA-004 | The system shall log all outbound WhatsApp messages with delivery status | Must | |
| FR-WA-005 | The system shall support broadcast to cohorts (e.g., batch reminders for students) | Should | Rate-limit aware |
| FR-WA-006 | Two-way WhatsApp (patient replies) shall route to staff inbox with assignment | Could | Phase 2 — complex |

**Challenge:** WhatsApp is convenient but **not a medical record system**. Requirements explicitly separate notification use cases from clinical document storage.

---

### 4.8 Video Learning

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-VID-001 | The system shall host or link video lectures within course modules | Must | Hosting strategy TBD |
| FR-VID-002 | The system shall track watch progress and completion percentage | Must | LMS integration |
| FR-VID-003 | Videos shall support captions/transcripts for accessibility | Should | |
| FR-VID-004 | The system shall restrict video access to enrolled students | Must | DRM or access control |
| FR-VID-005 | The system shall support live streaming or integrated live sessions | Could | Zoom/Meet embed acceptable initially |
| FR-VID-006 | Recording consent shall be captured for live sessions where required | Should | Jurisdiction-dependent |

---

### 4.9 MCQ System

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-MCQ-001 | Instructors shall create question banks with categories and difficulty | Must | |
| FR-MCQ-002 | The system shall support timed exams and practice modes | Must | |
| FR-MCQ-003 | The system shall randomize questions and answer order where configured | Should | Integrity |
| FR-MCQ-004 | The system shall auto-grade objective questions and report scores | Must | |
| FR-MCQ-005 | The system shall restrict attempts and detect anomalous completion times | Should | Anti-cheating baseline |
| FR-MCQ-006 | The system shall provide item analysis (discrimination, difficulty) | Could | Analytics phase |
| FR-MCQ-007 | Students shall review permitted feedback after submission window | Should | Pedagogy |

**Missing (added):** Question banks, practice vs exam modes, integrity controls.

---

### 4.10 Assignment System

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-ASG-001 | Instructors shall create assignments with due dates, rubrics, and file limits | Must | |
| FR-ASG-002 | Students shall submit files or rich text before deadline | Must | |
| FR-ASG-003 | Late submissions shall follow configurable policies | Should | |
| FR-ASG-004 | Instructors/TAs shall grade, comment, and return submissions | Must | |
| FR-ASG-005 | The system shall maintain submission version history | Should | Dispute resolution |
| FR-ASG-006 | Plagiarism detection integration | Could | Future or third-party |
| FR-ASG-007 | Group assignments with member attribution | Could | Advanced |

---

### 4.11 CMS (Content Management System)

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-CMS-001 | Authorized users shall create and publish web pages, blog posts, and announcements | Must | |
| FR-CMS-002 | CMS shall support media library (images, PDFs, video metadata) | Must | |
| FR-CMS-003 | CMS content shall support draft, review, publish workflow | Should | Optional approval chain |
| FR-CMS-004 | CMS shall feed public website and in-app announcements | Must | Single content source |
| FR-CMS-005 | CMS shall support scheduled publishing | Should | |
| FR-CMS-006 | SEO fields (title, description, OG tags) shall be editable per content item | Should | |

---

### 4.12 Analytics

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR-ANL-001 | The doctor shall view appointment volume, no-show rate, and utilization by hospital | Must | MVP dashboard |
| FR-ANL-002 | The system shall report student enrollment, completion, and average scores | Must | LMS metrics |
| FR-ANL-003 | The system shall report WhatsApp delivery and engagement rates | Should | |
| FR-ANL-004 | The system shall support date-range filtering and export (CSV/PDF) | Should | |
| FR-ANL-005 | The system shall present funnel metrics (site visit → booking completed) | Could | Growth analytics |
| FR-ANL-006 | Role-based analytics visibility shall restrict sensitive aggregates | Must | Hospital admin vs doctor |

**Challenge:** Analytics listed last in stakeholder input but **minimum metrics must ship with each module**, not as a monolithic Phase 4 dump.

---

### 4.13 Cross-Cutting Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-X-001 | Role-based access control across all modules | Must |
| FR-X-002 | Comprehensive audit log for sensitive actions | Must |
| FR-X-003 | User account lifecycle (invite, activate, suspend, delete) | Must |
| FR-X-004 | Global search for patients, students, appointments (authorized scope) | Should |
| FR-X-005 | Notification orchestration (in-app, email, SMS, WhatsApp) | Must |
| FR-X-006 | Document upload/storage with access control | Must |
| FR-X-007 | Configurable timezone handling across hospitals | Must |
| FR-X-008 | Patient identity matching to reduce duplicates | Should |

---

## 5. Non-Functional Requirements

| ID | Category | Requirement | Target |
|----|----------|-------------|--------|
| NFR-001 | Security | Encryption in transit for all authenticated sessions | TLS 1.2+ |
| NFR-002 | Security | Encryption at rest for PHI and personal data | Industry standard |
| NFR-003 | Privacy | Consent capture and preference enforcement | By feature |
| NFR-004 | Availability | Core booking and dashboard availability | 99.5% (TBD) |
| NFR-005 | Performance | Appointment slot search response | < 3 seconds (typical load) |
| NFR-006 | Scalability | Support growth in patients and students without redesign | 10x headroom |
| NFR-007 | Usability | Mobile-responsive for patient and student flows | Must |
| NFR-008 | Accessibility | WCAG 2.1 AA for public and portal surfaces | Should |
| NFR-009 | Auditability | Retain audit logs per compliance policy | 7 years (assumption — verify legally) |
| NFR-010 | Localization | Date/time, currency, language formatting | Configurable |
| NFR-011 | Recoverability | Backup and disaster recovery for critical data | RPO/RTO TBD |
| NFR-012 | Maintainability | Modular product boundaries for phased delivery | Architectural principle |

---

## 6. Constraints

| ID | Constraint |
|----|------------|
| CON-001 | Single physician-centric ownership model in v1 |
| CON-002 | WhatsApp Business API policies constrain message templates and session rules |
| CON-003 | Healthcare regulations vary by country — compliance scope must be declared before build |
| CON-004 | Video hosting costs and bandwidth may limit 4K or offline downloads |
| CON-005 | Hospital IT may restrict integrations — manual workflows must remain viable |

---

## 7. Out of Scope (v1 Product)

- Full EMR/EHR replacement
- Hospital billing, inventory, payroll
- Native mobile apps (responsive web acceptable)
- AI diagnosis or autonomous clinical decision support
- Marketplace for third-party doctors
- Insurance claim processing
- Real-time operating theater management

---

## 8. Assumptions

1. Users have smartphones with WhatsApp for patient communication in target market.
2. Hospitals agree to adopt doctor-led scheduling rules within the platform.
3. Students have devices sufficient for video streaming (minimum bandwidth assumed).
4. The doctor provides initial content (bio, lecture materials, question banks).
5. A legal entity will own patient data processing agreements (DPA/BAA as applicable).
6. Payment processing, if added, uses a third-party gateway — platform does not store card PANs.
7. English is the primary admin language; localized patient UI is optional at launch.

---

## 9. Dependencies (External)

| Dependency | Impact |
|------------|--------|
| WhatsApp Business API / BSP | Messaging module |
| Video hosting/CDN provider | Video learning |
| SMS/Email provider | Notifications |
| Identity verification service (optional) | Patient registration quality |
| Cloud infrastructure provider | Hosting (future phase) |
| Domain and SSL certificate | Public website |

---

## 10. Acceptance Criteria (Product-Level)

### 10.1 MVP Acceptance (Illustrative — to be finalized)

> **Scope clarification (ADR-007, `44_Final_Architecture_Summary.md`):** Acceptance is **phased**. **MVP-P1 (Phase 1 exit)** covers items 1–3 and 7–8 below. **MVP-Platform (Phases 1–3 exit / v1.0 platform complete)** requires the full list including LMS and WhatsApp items.

#### MVP-P1 — Phase 1 Foundation Exit

1. A patient can discover a hospital on the public site, book an available slot, and receive confirmation (email or in-app; WhatsApp optional stub).
2. The doctor sees the booking on a unified dashboard with correct hospital context.
3. Cross-hospital double-booking is prevented by system rules.
4. Hospital staff can check in patients and mark appointments complete.
5. All sensitive actions produce audit log entries retrievable by authorized admins.

#### MVP-Platform — Full Platform Acceptance (Phases 1–3)

All MVP-P1 criteria, plus:

6. A student can log in, watch a lecture, complete an MCQ, and submit an assignment.
7. The doctor can view student scores and appointment analytics for a selected date range.
8. WhatsApp appointment reminders are sent to opted-in patients with delivery logs.

### 10.2 Quality Gates

- No critical unresolved security findings in pre-launch review
- Accessibility spot-check on booking and LMS student flows
- Load test on appointment search meets NFR-005 under expected peak

---

## 11. Requirements Traceability

| Vision Goal | Primary Requirements |
|-------------|---------------------|
| Unified Control | FR-DOC-001–008, FR-X-001 |
| Multi-Hospital | FR-HOS-001–005, FR-APT-002–003 |
| Patient Self-Service | FR-PAT-001–004, FR-WEB-003 |
| Educational Excellence | FR-LMS-001–008, FR-MCQ-*, FR-ASG-* |
| Operational Transparency | FR-ANL-001–006 |
| Trust & Compliance | FR-WA-002, FR-X-002, NFR-001–003 |

---

## 12. Open Questions

| # | Question | Owner | Impact |
|---|----------|-------|--------|
| OQ-001 | Target country/jurisdiction for compliance? | Stakeholder | High |
| OQ-002 | Is online payment required at launch? | Stakeholder | Medium |
| OQ-003 | Will hospitals require their own admin login or doctor-only? | Stakeholder | Medium |
| OQ-004 | Maximum expected students per cohort? | Stakeholder | Medium |
| OQ-005 | Live video native vs embed (Zoom/Meet)? | Product | Medium |
| OQ-006 | Patient identity verification level (OTP vs document)? | Product/Legal | High |
| OQ-007 | Data retention period for educational records? | Legal | Medium |

---

## 13. Future Requirements (Backlog)

- FHIR-based clinical data import/export
- Telemedicine with in-platform video consultation
- Patient family/caregiver proxy access
- CME credit tracking
- Advanced proctoring for remote exams
- Multi-doctor practice expansion
- API for hospital system integration

---

## 14. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial product requirements |

**Related Documents:** `03_Feature_List.md`, `04_User_Personas.md`, `05_User_Journeys.md`

---

*Requirements will evolve as open questions are resolved. Changes require version increment and traceability update.*

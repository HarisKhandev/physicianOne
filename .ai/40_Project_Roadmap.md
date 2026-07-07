# 40 — Project Roadmap

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `01_Project_Vision.md` §14, `02_Product_Requirements.md`

---

## 1. Purpose

Phased delivery roadmap from **MVP through v2**, aligned with strategic phases in the vision document. Includes milestones, module dependencies, and quarterly planning framework.

---

## 2. Roadmap Overview

```mermaid
gantt
    title HC-DE Phased Delivery (Indicative)
    dateFormat YYYY-MM
    section Phase 1 Foundation
    Public Website           :p1a, 2026-07, 2M
    Hospital Config          :p1b, 2026-07, 2M
    Appointment Core           :p1c, 2026-08, 3M
    Doctor Dashboard MVP       :p1d, 2026-09, 2M
    section Phase 2 Engagement
    Patient Portal             :p2a, 2026-11, 3M
    WhatsApp Notifications     :p2b, 2026-12, 2M
    Basic Analytics            :p2c, 2027-01, 2M
    section Phase 3 Education
    LMS Core                   :p3a, 2027-02, 3M
    Video Learning             :p3b, 2027-03, 2M
    MCQ + Assignments          :p3c, 2027-04, 3M
    section Phase 4 Operations
    CMS Depth                  :p4a, 2027-07, 2M
    Hospital Mgmt Advanced     :p4b, 2027-07, 3M
    Advanced Analytics         :p4c, 2027-09, 2M
    section Phase 5 Intelligence
    Mobile Apps                :p5a, 2027-11, 4M
    AI Assists                 :p5b, 2028-01, 3M
    Integrations FHIR          :p5c, 2028-03, 4M
```

*Dates are indicative — adjust after team sizing and jurisdiction decision (`OQ-001`).*

---

## 3. Phase Definitions

### Phase 1 — Foundation (MVP)

**Vision alignment:** `01` §14 Phase 1  
**Target version:** `v1.0.0`

| Milestone | Modules | Key Requirements | Exit Criteria |
|-----------|---------|------------------|---------------|
| M1.1 Public presence | Public Website, CMS (basic) | FR-WEB-001–003, FR-CMS-001,004 | SEO pages live; hospital CTAs work |
| M1.2 Hospital contexts | Hospital Management | FR-HOS-001–005 | ≥2 hospitals configured |
| M1.3 Scheduling core | Appointment Management | FR-APT-001–003,005–007 | Cross-hospital conflict prevention |
| M1.4 Doctor command center | Doctor Dashboard | FR-DOC-001–003,007 | Unified day view across hospitals |
| M1.5 Staff operations | Appointments + RBAC | FR-APT-006, FR-X-001,002 | Check-in; audit logs |

**MVP acceptance:** `02` §10.1 (booking + dashboard + conflict prevention)

**Explicitly deferred:** Full patient portal, LMS, WhatsApp (optional stub only), payments

---

### Phase 2 — Engagement (v1.1 – v1.3)

**Vision alignment:** `01` §14 Phase 2

| Milestone | Modules | Key Requirements |
|-----------|---------|------------------|
| M2.1 Patient self-service | Patient Portal | FR-PAT-001–006 |
| M2.2 Messaging | WhatsApp, Notifications | FR-WA-001–004, FR-X-005 |
| M2.3 Insights | Analytics (basic) | FR-ANL-001,003,006 |
| M2.4 Documents | File upload (patient) | FR-PAT-005, FR-X-006 |

**Exit criteria:** ≥60% eligible bookings online (12-month goal); WhatsApp reminders with zero PHI incidents

---

### Phase 3 — Education (v1.4 – v1.8)

**Vision alignment:** `01` §14 Phase 3

| Milestone | Modules | Key Requirements |
|-----------|---------|------------------|
| M3.1 LMS foundation | Student LMS | FR-LMS-001–005 |
| M3.2 Video | Video Learning | FR-VID-001–004 |
| M3.3 Assessment | MCQ System | FR-MCQ-001–005 |
| M3.4 Coursework | Assignment System | FR-ASG-001–005 |
| M3.5 Doctor oversight | Doctor Dashboard + Analytics | FR-DOC-005, FR-ANL-002 |

**Exit criteria:** Student E2E path (`37` E2E-004); course completion metrics live

---

### Phase 4 — Operations (v2.0)

**Vision alignment:** `01` §14 Phase 4

| Milestone | Modules | Deliverables |
|-----------|---------|--------------|
| M4.1 CMS maturity | CMS | Workflow, scheduled publish |
| M4.2 Hospital depth | Hospital Management | Utilization reports, departments |
| M4.3 Analytics platform | Analytics | Exports, funnel, role-based views |
| M4.4 Notification orchestration | All channels | Unified preference center |

---

### Phase 5 — Intelligence (v2.x)

**Vision alignment:** `01` §14 Phase 5, `01` §13

| Milestone | Modules | Deliverables |
|-----------|---------|--------------|
| M5.1 Mobile | React Native apps | `42_Mobile_App_Preparation.md` |
| M5.2 AI assists | MCQ gen, triage bot | `41_Future_AI_Features.md` |
| M5.3 Integrations | FHIR, telemedicine | EMR sync pilot |
| M5.4 Multi-doctor SaaS | Platform tenancy model | Network expansion (`01` §13) |

---

## 4. Module Dependency Graph

```mermaid
flowchart TD
    AUTH[Auth + RBAC] --> HOS[Hospital Management]
    HOS --> APT[Appointments]
    APT --> WEB[Public Website]
    APT --> DOC[Doctor Dashboard]
    AUTH --> PAT[Patient Portal]
    APT --> PAT
    AUTH --> LMS[Student LMS]
    LMS --> VID[Video Learning]
    LMS --> MCQ[MCQ System]
    LMS --> ASG[Assignment System]
    APT --> WA[WhatsApp]
    PAT --> WA
    CMS[CMS] --> WEB
    CMS --> LMS
    APT --> ANL[Analytics]
    LMS --> ANL
    WA --> ANL
    DOC --> ANL
```

**Critical path:** Auth → Hospital → Appointments → (Public Web + Doctor Dashboard)

---

## 5. Version Mapping

| Release | Phase | Scope Summary |
|---------|-------|---------------|
| **MVP / v1.0** | 1 | Book, dashboard, hospitals |
| **v1.1–v1.3** | 2 | Portal, WhatsApp, basic analytics |
| **v1.4–v1.8** | 3 | Full LMS stack |
| **v2.0** | 4 | Operations maturity |
| **v2.x** | 5 | Mobile, AI, integrations, multi-doctor |

---

## 6. Dependencies Between Phases

| Dependency | Reason |
|------------|--------|
| Phase 2 requires Phase 1 | Patient portal needs appointment APIs |
| Phase 3 can parallel partial Phase 2 | LMS auth independent but doctor dashboard integration needs stable Phase 1 |
| WhatsApp requires patient identity | Phase 2 after patient registration |
| Advanced analytics requires data | Phase 4 after modules generate events |
| Mobile apps require stable API v1 | Phase 5 after API semver stable |
| Multi-doctor SaaS requires RBAC hardening | Phase 5 — v1 is single-physician (`CON-001`) |

---

## 7. Future Multi-Doctor SaaS Strategy

From `01_Project_Vision.md` §13 and `02` §13:

| Stage | Model |
|-------|-------|
| **v1** | Single physician owner; hospitals as contexts |
| **v2 prep** | Extract doctor profile as tenant boundary in data model |
| **v3 network** | Multi-doctor with shared infrastructure; white-label option |
| **Commercial** | Per-doctor subscription; hospital read-only admin optional |

**Architectural hook:** Design RBAC and branding per hospital now; defer tenant isolation complexity until Phase 5.

---

## 8. Open Dependencies on Stakeholders

| Item | Blocks |
|------|--------|
| OQ-001 Jurisdiction | Production launch |
| OQ-002 Payments | Phase 2 billing features |
| OQ-006 Patient verification | Portal registration design |
| Hospital IT approval | Integration features Phase 5 |

---

## 9. Related Documents

| Document | Topic |
|----------|-------|
| `38_Deployment_Strategy.md` | Release mechanics |
| `39_Risk_Assessment.md` | Phase risks |
| `44_Final_Architecture_Summary.md` | Master summary |

---

## 10. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial project roadmap |

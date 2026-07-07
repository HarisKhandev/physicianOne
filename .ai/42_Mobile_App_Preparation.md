# 42 — Mobile App Preparation

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `01_Project_Vision.md` §13, `02_Product_Requirements.md` §7, `15_Sharing_Strategy.md`, `11_Frontend_Architecture.md`

---

## 1. Purpose

Future **mobile app strategy** for HC-DE using **React Native** as planned in Phase 0.2 architecture. Native apps are **out of scope for v1** (`02` §7) — responsive web is acceptable until Phase 5.

---

## 2. Strategic Rationale

| Driver | Mobile Priority |
|--------|-----------------|
| Patient booking on smartphones | High |
| WhatsApp users expect app-like experience | High |
| Student video/MCQ on mobile | Medium |
| Doctor dashboard on mobile | Medium (read-heavy first) |
| Hospital staff check-in tablet/mobile | Medium |

---

## 3. App Portfolio

```mermaid
flowchart TB
    subgraph Phase5Mobile [Phase 5 Mobile Apps]
        PA[Patient App]
        SA[Student App]
        DA[Doctor App - optional v2.x]
    end
    API[HC-DE API v1+] --> PA
    API --> SA
    API --> DA
    PKG[Shared packages] --> PA
    PKG --> SA
```

| App | Primary Users | Phase | Priority |
|-----|---------------|-------|----------|
| **Patient App** | Patients | 5a | **Mobile-first candidate** |
| **Student App** | Medical students | 5a | **Mobile-first candidate** |
| **Doctor App** | Physician | 5b+ | Read-only schedule first; defer full admin |
| **Staff App** | Reception | Future | Consider PWA before native |

---

## 4. Mobile-First Modules

Modules where native mobile delivers disproportionate value:

| Module | Mobile-First Rationale | Web Continues |
|--------|------------------------|---------------|
| **Appointment booking** | On-the-go scheduling, push reminders | Full admin, complex rescheduling |
| **Patient portal notifications** | Push for reminders, document ready | Document upload on desktop optional |
| **Student LMS (video/MCQ)** | Consumption on phone | Assignment file upload may prefer desktop |
| **WhatsApp deep links** | Open app from WA message | — |

**Not mobile-first:** CMS authoring, analytics dashboards, MCQ authoring, hospital configuration.

---

## 5. React Native Technical Strategy

Per Phase 0.2 architecture (`11_Frontend_Architecture.md`, `15_Sharing_Strategy.md`):

| Decision | Choice |
|----------|--------|
| **Framework** | React Native (Expo managed workflow initially) |
| **Language** | TypeScript strict |
| **Navigation** | React Navigation |
| **State** | Same patterns as web — shared query client |
| **Auth** | OAuth2/OIDC or JWT secure storage (Keychain/Keystore) |
| **API** | Same REST `/api/v1/` — no mobile-specific business logic duplication |

---

## 6. Shared Code Strategy

Reference: `15_Sharing_Strategy.md` (monorepo)

```
packages/
  types/          # Shared TS types (web + mobile)
  utils/          # date/timezone, validation
  api-client/     # Generated from OpenAPI
  ui-tokens/      # Design tokens (not full web components)
apps/
  web/            # React web
  mobile-patient/ # React Native
  mobile-student/ # React Native (or unified with role switch)
  api/            # FastAPI
```

| Share | Do Not Share (initially) |
|-------|--------------------------|
| Types, API client, validation, business constants | Web-only DOM components |
| Auth token refresh logic | Next.js-specific routing |
| i18n strings | CSS — use RN StyleSheet / nativewind |

**Target:** ≥60% logic shared between web patient portal and patient mobile app.

---

## 7. Patient App vs Student App

| Dimension | Patient App | Student App |
|-----------|-------------|-------------|
| **Auth identity** | Patient profile | Student/enrollment ID |
| **Primary flows** | Book, reschedule, documents, reminders | Courses, video, MCQ, assignments |
| **Compliance** | PHI access controls, consent | FERPA-like education records |
| **Offline** | View upcoming appointments (cached) | Download lecture metadata; video offline Phase 5+ |
| **Push topics** | Appointment reminders, document shared | Assignment due, exam window, announcements |
| **Branding** | Doctor + hospital context | Course/cohort context |
| **Separate apps?** | Recommended (store clarity, permissions) | Recommended |

**Unified app rejected for v1 mobile:** Different compliance surfaces and store positioning; may share codebase with role gate in Phase 5+ if UX research supports.

---

## 8. Push Notifications

| Aspect | Strategy |
|--------|----------|
| **Provider** | FCM (Android) + APNs (iOS) via Expo Notifications or OneSignal |
| **Orchestration** | Backend notification service (`24_Notification_System.md`) — same event source as email/WhatsApp |
| **Preference center** | Respect FR-PAT-006 / FR-X-005 — push is optional channel |
| **PHI in push** | **Never** — generic "You have an upcoming appointment" + tap to authenticate |
| **Deep linking** | Universal links to appointment detail, course module |
| **WhatsApp relationship** | Push complements WA; user chooses primary reminder channel |

---

## 9. Mobile Security

- Certificate pinning (production)
- Biometric unlock for app reopen (optional)
- No PHI in app switcher screenshots (secure flag on sensitive screens)
- Jailbreak/root detection (warn, not block initially)
- Remote wipe session on password change

---

## 10. Preparation During Web Phases (1–4)

Build mobile-ready foundations before Phase 5:

- [ ] API-first — all features accessible via REST
- [ ] OpenAPI spec published; generate `@hc-de/api-client`
- [ ] Responsive web validates mobile UX patterns
- [ ] Push notification events modeled in notification service (even if web-only initially)
- [ ] Design tokens shared early
- [ ] Image/asset sizes optimized for mobile bandwidth

---

## 11. Release Strategy

| Stage | Approach |
|-------|----------|
| Internal TestFlight / Play Internal | Staging API |
| Beta | Limited patient/student cohort |
| GA | Same semver as web major releases |

---

## 12. Related Documents

| Document | Topic |
|----------|-------|
| `15_Sharing_Strategy.md` | Monorepo sharing |
| `40_Project_Roadmap.md` | Phase 5 timing |
| `36_Security_Checklist.md` | Mobile security |
| `38_Deployment_Strategy.md` | App store release pipeline |

---

## 13. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial mobile app preparation |

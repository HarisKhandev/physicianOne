# 37 — Testing Strategy

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `02_Product_Requirements.md` §10, `22_Appointment_System.md`, `21_MCQ_Engine.md`, `25_LMS_Architecture.md`

---

## 1. Purpose

Define the **testing pyramid**, module-specific strategies, healthcare considerations, and **CI gates** for HC-DE quality assurance.

---

## 2. Testing Pyramid

```mermaid
graph TB
    E2E[E2E Tests — few, critical paths]
    INT[Integration Tests — API, DB, messaging]
    UNIT[Unit Tests — domain logic, validators]
    E2E --> INT --> UNIT
```

| Layer | Scope | Target Coverage | Tools (Planned) |
|-------|-------|-----------------|-----------------|
| **Unit** | Pure functions, validators, RBAC rules, slot conflict logic | ≥80% on domain modules | pytest, Vitest |
| **Integration** | API + DB, webhook handlers, notification dispatch | All critical endpoints | pytest + test DB, MSW |
| **E2E** | User journeys across portals | MVP paths (see §5) | Playwright |
| **Manual / Exploratory** | UX, accessibility, clinical workflows | Pre-release | Checklist-driven |

**Principle:** Push complexity down — cross-hospital booking rules tested heavily at unit/integration; one E2E happy path.

---

## 3. Unit Testing Strategy

### 3.1 Backend (FastAPI)

- Slot conflict detection across hospitals (`FR-APT-003`)
- Cancellation policy enforcement (`FR-APT-005`)
- RBAC permission matrix
- MCQ scoring, randomization, attempt limits
- WhatsApp template variable validation (no PHI patterns)
- Timezone conversion for hospital display

### 3.2 Frontend (React)

- Form validation schemas
- Date/time display per hospital timezone
- Role-gated component rendering
- Reducers/hooks for appointment and LMS UI state

---

## 4. Integration Testing Strategy

### 4.1 API Integration

- CRUD flows with auth headers per role
- Transaction rollback on booking failure
- Audit log row created on sensitive mutations
- File upload → storage mock → authorized download

### 4.2 External Service Integration (Mocked in CI)

| Service | Test Approach |
|---------|---------------|
| WhatsApp BSP | Mock webhook + send API |
| Email/SMS provider | Capture in test sink |
| Video CDN | Mock signed URL generation |
| Object storage | MinIO or localstack in CI |

### 4.3 Database

- Use isolated test database per CI job
- Migrations apply cleanly up and down
- Seed fixtures: at least 2 hospitals, overlapping doctor calendar

---

## 5. E2E Testing Strategy

### 5.1 MVP Critical Paths (`02` §10.1)

| ID | Journey | Portals |
|----|---------|---------|
| E2E-001 | Patient discovers hospital → books slot → receives confirmation | Public → Patient |
| E2E-002 | Doctor sees booking on unified dashboard | Doctor |
| E2E-003 | Cross-hospital double-book attempt fails | Public/Patient |
| E2E-004 | Student watches lecture → completes MCQ → submits assignment | Student LMS |
| E2E-005 | Staff check-in → mark complete | Staff |
| E2E-006 | WhatsApp reminder sent to opted-in patient (staging sandbox) | Background + audit |

### 5.2 E2E Conventions

- Run against staging with test patients/students
- No real PHI — synthetic data only
- Parallelize by portal; isolate test accounts
- Flake budget: <2% retry policy

---

## 6. Healthcare-Specific Testing Considerations

| Concern | Test Requirement |
|---------|------------------|
| **PHI leakage** | Assert API responses exclude fields per role; logs contain no PHI |
| **Consent** | Cannot send WhatsApp without opt-in record |
| **Audit trail** | Every E2E sensitive action verifiable in audit API |
| **Accessibility** | axe-core on booking and LMS flows (`NFR-008`) |
| **Performance** | Slot search < 3s under load (`NFR-005`) |
| **Data residency** | Staging mirrors prod region when declared |

---

## 7. Module Test Scenarios

### 7.1 Appointment System (`22_Appointment_System.md`)

| Scenario | Type |
|----------|------|
| Book available slot at Hospital A | Integration |
| Reject booking when doctor blocked for surgery | Unit |
| Reject second booking overlapping slot at Hospital B | Unit + Integration |
| Waitlist when full (`FR-APT-004`) | Integration |
| Reschedule within policy window | E2E |
| Staff check-in status transitions | Integration |
| Recurring availability template expansion | Unit |

### 7.2 MCQ Engine (`21_MCQ_Engine.md`)

| Scenario | Type |
|----------|------|
| Timed exam auto-submit at expiry | Integration |
| Randomized question order per student | Unit |
| Max attempts exceeded → blocked | Integration |
| Anomalous completion time flagged | Unit |
| Practice mode vs exam mode behavior | Integration |
| Post-submit feedback visibility window | E2E |

### 7.3 LMS (`25_LMS_Architecture.md`)

| Scenario | Type |
|----------|------|
| Enrollment prerequisite gating | Integration |
| Video progress % sync | Integration |
| Assignment late policy | Unit |
| Grading updates student progress | E2E |
| Course announcement to cohort | Integration |

### 7.4 WhatsApp (`23_WhatsApp_System.md`)

| Scenario | Type |
|----------|------|
| Opt-out prevents send | Integration |
| Template variable substitution | Unit |
| Delivery status webhook updates log | Integration |
| PHI pattern in template vars rejected | Unit |

---

## 8. Testing Checklist (Pre-Merge / Pre-Release)

### 8.1 Developer Pre-PR

- [ ] Unit tests for new business logic
- [ ] Integration test for new API endpoints
- [ ] Lint and typecheck pass
- [ ] Manual smoke on affected portal

### 8.2 Pre-Release (Staging)

- [ ] All E2E MVP paths green
- [ ] Load test: appointment search meets NFR-005
- [ ] Security checklist spot-check (`36`)
- [ ] Accessibility spot-check on booking + LMS
- [ ] Regression on RBAC matrix

---

## 9. CI Testing Gates

Planned GitHub Actions pipeline (`38_Deployment_Strategy.md`):

```mermaid
flowchart LR
    PR[Pull Request] --> LINT[Lint + Typecheck]
    LINT --> UNIT[Unit Tests]
    UNIT --> INT[Integration Tests]
    INT --> SEC[Security Scan]
    SEC --> MERGE[Merge allowed]
    MERGE --> STG[Deploy Staging]
    STG --> E2E[E2E Suite]
    E2E --> REL[Release approval]
```

| Gate | Blocks Merge | Blocks Release |
|------|--------------|----------------|
| ESLint / Ruff | ✓ | ✓ |
| Typecheck (TS + mypy) | ✓ | ✓ |
| Unit tests | ✓ | ✓ |
| Integration tests | ✓ | ✓ |
| Coverage drop > 5% on domain modules | Warning | ✓ (critical modules) |
| SAST / dependency audit (high+) | ✓ | ✓ |
| E2E suite | — | ✓ |
| Load test NFR-005 | — | ✓ (major releases) |

---

## 10. Test Data Management

- Synthetic patients/students with faker — no real data
- Hospital fixtures: at least 2 hospitals, different timezones
- Reset staging DB on schedule; anonymized prod-like volume optional

---

## 11. Related Documents

| Document | Topic |
|----------|-------|
| `35_Coding_Standards.md` | DoD, PR standards |
| `36_Security_Checklist.md` | Security testing |
| `38_Deployment_Strategy.md` | CI/CD |
| `40_Project_Roadmap.md` | Phase-scoped test priorities |

---

## 12. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial testing strategy |

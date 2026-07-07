# 39 — Risk Assessment

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `01_Project_Vision.md` §9, `02_Product_Requirements.md`, `36_Security_Checklist.md`

---

## 1. Purpose

Consolidated **risk register** for HC-DE covering technical, operational, compliance, and business dimensions. Includes likelihood × impact matrix and mitigation strategies drawn from prior architecture and product documents.

---

## 2. Risk Matrix Legend

| | **Impact: Low (1)** | **Impact: Medium (2)** | **Impact: High (3)** | **Impact: Critical (4)** |
|---|---------------------|------------------------|----------------------|--------------------------|
| **Likelihood: Rare (1)** | Low | Low | Medium | Medium |
| **Likelihood: Unlikely (2)** | Low | Medium | Medium | High |
| **Likelihood: Possible (3)** | Medium | Medium | High | High |
| **Likelihood: Likely (4)** | Medium | High | High | Critical |
| **Likelihood: Almost Certain (5)** | High | High | Critical | Critical |

**Score** = Likelihood × Impact → Priority: 1–4 Low, 5–9 Medium, 10–15 High, 16–20 Critical

---

## 3. Technical Risks

| ID | Risk | L | I | Score | Source | Mitigation |
|----|------|---|---|-------|--------|------------|
| T-001 | Cross-hospital double-booking | 3 | 4 | **12** | `01` §9, `FR-APT-003` | Master calendar; conflict at reservation; heavy testing (`37`) |
| T-002 | WhatsApp BSP outage blocks reminders | 3 | 2 | 6 | `02` §9 deps | Multi-channel fallback (SMS/email); queue retries |
| T-003 | Video CDN cost overrun | 3 | 2 | 6 | `CON-004` | Tiered quality; embed live sessions initially |
| T-004 | Schema migration downtime | 2 | 3 | 6 | `38` | Expand-contract migrations; staged deploy |
| T-005 | MCQ cheating / integrity failure | 3 | 3 | 9 | `01` §8, `FR-MCQ-005` | Randomization, timers, anomaly detection; future proctoring |
| T-006 | Performance degradation on slot search | 2 | 3 | 6 | `NFR-005` | Indexing, caching, load tests in CI |
| T-007 | Monorepo complexity slows delivery | 3 | 2 | 6 | Architecture | Clear package boundaries (`15`); CODEOWNERS |
| T-008 | Single API becomes bottleneck | 2 | 2 | 4 | Future microservices | Modular monolith first; extract workers (notifications) |

---

## 4. Operational Risks

| ID | Risk | L | I | Score | Source | Mitigation |
|----|------|---|---|-------|--------|------------|
| O-001 | Doctor single point of failure for decisions | 4 | 3 | **12** | `01` §9 | Delegation RBAC; clinic manager roles |
| O-002 | Staff adoption failure at hospitals | 3 | 3 | 9 | `01` §5 | Training; manual fallback workflows (`CON-005`) |
| O-003 | Insufficient monitoring misses outage | 2 | 3 | 6 | `43` | Synthetics, alerting, on-call runbook |
| O-004 | Backup restore untested | 2 | 4 | 8 | `NFR-011` | Quarterly restore drills |
| O-005 | Dependency on single physician brand | 3 | 3 | 9 | `01` §12 | Succession model; staff-operated modes |
| O-006 | Scope creep across 12 modules | 4 | 3 | **12** | `01` §9 | Phased roadmap (`40`); strict phase gates |

---

## 5. Compliance & Privacy Risks

| ID | Risk | L | I | Score | Source | Mitigation |
|----|------|---|---|-------|--------|------------|
| C-001 | PHI sent via WhatsApp | 3 | 4 | **12** | `01` §9, `FR-WA-003` | Template-only; no PHI in vars; staff policy |
| C-002 | Jurisdiction undeclared → wrong controls | 4 | 4 | **16** | `OQ-001` | Block production until declared; legal review |
| C-003 | Audit log gaps on sensitive action | 2 | 4 | 8 | `FR-X-002` | Audit middleware; pre-release checklist |
| C-004 | Patient identity duplication / wrong record | 3 | 4 | **12** | `FR-X-008`, `OQ-006` | Identity verification policy; merge workflow |
| C-005 | Data residency violation | 2 | 4 | 8 | `01` §9 | Region-specific hosting when required |
| C-006 | Educational record retention non-compliance | 2 | 3 | 6 | `OQ-007` | Legal-defined retention; automated lifecycle |
| C-007 | WCAG accessibility legal exposure | 2 | 2 | 4 | `NFR-008` | AA target; automated + manual a11y tests |

---

## 6. Business Risks

| ID | Risk | L | I | Score | Source | Mitigation |
|----|------|---|---|-------|--------|------------|
| B-001 | Low online booking adoption | 3 | 3 | 9 | `01` §4 | UX investment; WhatsApp deep links; hospital staff training |
| B-002 | Hospital partner refuses platform scheduling | 3 | 3 | 9 | `02` §8 | Per-hospital config; visibility reports for admins |
| B-003 | Student churn due to poor LMS UX | 2 | 2 | 4 | Vision LMS goal | Progressive LMS rollout; pilot cohort |
| B-004 | Reputation damage from data incident | 1 | 4 | 4 | Healthcare context | Security program (`36`); incident response |
| B-005 | Multi-doctor SaaS premature scaling | 2 | 3 | 6 | `01` §13 | Defer until v1 stable; doctor-centric v1 (`CON-001`) |
| B-006 | Payment scope delays launch | 2 | 2 | 4 | `OQ-002` | Optional Phase 2+; manual fee at clinic |

---

## 7. Risk Heat Map (Summary)

```mermaid
quadrantChart
    title Risk Priority Map (selected)
    x-axis Low Impact --> High Impact
    y-axis Low Likelihood --> High Likelihood
    quadrant-1 Monitor
    quadrant-2 Mitigate actively
    quadrant-3 Accept
    quadrant-4 Critical focus
    Cross-hospital booking: [0.75, 0.55]
    PHI via WhatsApp: [0.85, 0.55]
    Jurisdiction undeclared: [0.95, 0.75]
    Scope creep: [0.7, 0.8]
    Doctor SPOF: [0.7, 0.75]
    Wrong patient record: [0.9, 0.55]
```

---

## 8. Top Critical / High Risks — Mitigation Plans

### C-002 — Jurisdiction Undeclared (Critical)

| Action | Owner | Timeline |
|--------|-------|----------|
| Stakeholder workshop to select primary jurisdiction | Product/Legal | Before Phase 1 build complete |
| Map controls to HIPAA/GDPR/local law | Compliance | Same |
| Document in `.ai/` compliance addendum | Architecture | After workshop |

### T-001 / C-001 — Scheduling + WhatsApp (High)

| Action | Owner | Timeline |
|--------|-------|----------|
| Implement atomic slot reservation | Engineering | Phase 1 |
| Template review board for WhatsApp | Product + Compliance | Before WA go-live |
| Integration tests for conflict + template validation | QA | Phase 1 CI |

### O-006 — Scope Creep (High)

| Action | Owner | Timeline |
|--------|-------|----------|
| Enforce phase gates in AI rules (`34`) and roadmap (`40`) | PM/Tech Lead | Ongoing |
| MVP acceptance criteria frozen per phase | Product | Phase kickoff |

---

## 9. Residual Risk Acceptance

Some risks are accepted for v1 with compensating controls:

| Risk | Acceptance Rationale | Compensating Control |
|------|---------------------|----------------------|
| No full EMR | Out of scope by design | Appointment-centric records only |
| Web-only (no native app) | `02` §7 | Responsive mobile web |
| Limited proctoring | Cost/complexity | Timed exams + anomaly flags |
| Manual hospital IT integration | `CON-005` | Export CSV; staff workflows |

---

## 10. Review Cadence

- **Quarterly** — full risk register review
- **Per phase gate** — reassess before next phase funding
- **Post-incident** — add/update risks within 5 business days

---

## 11. Related Documents

| Document | Topic |
|----------|-------|
| `36_Security_Checklist.md` | Control implementation |
| `40_Project_Roadmap.md` | Phase risk timing |
| `44_Final_Architecture_Summary.md` | Open questions |

---

## 12. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial risk assessment |

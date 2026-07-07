# 34 — AI Project Rules

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** All documents in `.ai/` (see `44_Final_Architecture_Summary.md`)

---

## 1. Purpose

This document defines how **Cursor rules**, **AI coding assistants**, and **human developers** must interact with the Healthcare Digital Ecosystem (HC-DE) codebase. It ensures AI-assisted development remains aligned with architecture, compliance, and phased delivery boundaries.

---

## 2. Single Source of Truth

| Priority | Location | Use |
|----------|----------|-----|
| **1** | `.ai/` folder | Architecture, requirements, patterns, security, testing — **read before coding** |
| **2** | `.cursor/rules/` | Project-specific Cursor rules derived from this document |
| **3** | Issue tracker / PR descriptions | Sprint-level scope and acceptance criteria |
| **4** | Inline code comments | Local non-obvious logic only — not a substitute for docs |

**Rule:** If code or AI output contradicts `.ai/`, stop and reconcile with documentation (or propose a doc update via PR).

---

## 3. Cursor Rules (`.cursor/rules/`)

Create and maintain Cursor rules that mirror this document. Recommended rule files:

| Rule File | Scope | Key Instructions |
|-----------|-------|------------------|
| `00-source-of-truth.mdc` | Always apply | Read `.ai/` before changes; no architecture invention |
| `01-phase-awareness.mdc` | Always apply | Respect current delivery phase; no out-of-scope modules |
| `02-healthcare-compliance.mdc` | Backend, auth, messaging | PHI boundaries, audit logs, consent |
| `03-frontend.mdc` | `apps/web`, `packages/ui` | React/TypeScript conventions per `35_Coding_Standards.md` |
| `04-backend.mdc` | `apps/api` | FastAPI conventions, RBAC, API versioning |
| `05-testing.mdc` | `**/*.{test,spec}.*` | Testing pyramid per `37_Testing_Strategy.md` |
| `06-no-secrets.mdc` | Always apply | Never commit credentials, PHI fixtures, or production URLs |

### 3.1 Example Cursor Rule Content (Summary)

```
- Treat .ai/ as authoritative for architecture decisions
- Do not generate database migrations unless explicitly requested and phase-appropriate
- Do not send PHI in WhatsApp templates or logs
- Match existing naming, folder structure, and patterns in the repo
- Minimize diff scope; do not refactor unrelated code
- Ask before adding new dependencies
- Reference requirement IDs (FR-*, NFR-*) in PR descriptions when applicable
```

---

## 4. AI Assistant Rules for Development

### 4.1 Before Writing Code

1. **Identify phase** — Check `40_Project_Roadmap.md` and `01_Project_Vision.md` §14 for current phase scope.
2. **Read relevant `.ai/` docs** — At minimum: vision, requirements, module architecture, security checklist for the domain.
3. **Confirm module boundary** — HC-DE has distinct modules (Public Web, Doctor Dashboard, Patient Portal, LMS, etc.); do not merge concerns without architectural justification.
4. **Check open questions** — `02_Product_Requirements.md` §12 and `44_Final_Architecture_Summary.md` assumptions registry; flag blockers rather than guessing on compliance.

### 4.2 During Implementation

| Do | Do Not |
|----|--------|
| Follow `35_Coding_Standards.md` | Invent parallel patterns or duplicate utilities |
| Implement RBAC and audit hooks for sensitive actions | Bypass authorization "temporarily" |
| Use typed interfaces (TypeScript / Pydantic) | Use `any` or untyped dicts for domain models |
| Write tests per `37_Testing_Strategy.md` | Ship critical paths without tests |
| Keep WhatsApp messages template-based | Put PHI in WhatsApp body text |
| Respect hospital-scoped data access | Expose cross-hospital data without role checks |

### 4.3 After Implementation

- Update `.ai/` only when architecture or requirements change — not for every bug fix.
- Document breaking API changes in changelog / migration notes.
- Run security and testing checklists (`36`, `37`) before marking work complete.

---

## 5. How AI Should Interact With This Codebase

### 5.1 Repository Mental Model

```mermaid
flowchart TB
    AI[AI Assistant] --> READ[Read .ai/ docs]
    READ --> PHASE{In current phase?}
    PHASE -->|No| STOP[Stop / propose roadmap item]
    PHASE -->|Yes| CODE[Implement in module boundary]
    CODE --> TEST[Tests + lint]
    TEST --> REVIEW[Human review + checklists]
```

### 5.2 Module-Aware Prompting

When requesting AI help, specify:

- **Module** (e.g., Appointment Management, MCQ System)
- **Phase** (e.g., Phase 1 Foundation)
- **Requirement IDs** (e.g., FR-APT-003)
- **User role** affected (doctor, patient, student, staff)

### 5.3 Prohibited AI Behaviors

- Generating full EMR/EHR features when scope is appointment-centric records (`01` §10, `02` §7)
- Autonomous clinical decision support or AI diagnosis (out of scope v1)
- Storing card PANs or raw credentials
- Disabling audit logging for convenience
- Creating "god admin" bypass routes without documented break-glass procedure

### 5.4 Healthcare-Specific AI Guardrails

- **PHI minimization** — Logs, errors, and analytics use pseudonymous IDs where possible.
- **Consent-first** — Features touching WhatsApp, documents, or video require consent checks.
- **Education integrity** — MCQ/assignment AI assists are instructor-in-the-loop only (`41_Future_AI_Features.md`).

---

## 6. Phase-Aware Development Rules

Aligned with `01_Project_Vision.md` §14 and `40_Project_Roadmap.md`:

| Phase | AI May Implement | AI Must Defer |
|-------|------------------|---------------|
| **1 — Foundation** | Public site, booking, doctor dashboard core, hospital config | Full LMS, WhatsApp two-way, native mobile |
| **2 — Engagement** | Patient portal, WhatsApp notifications, basic analytics | Advanced AI, multi-doctor SaaS |
| **3 — Education** | LMS, video, MCQ, assignments | EMR integration, telemedicine billing |
| **4 — Operations** | Hospital depth, CMS workflows, advanced analytics | White-label multi-tenant |
| **5 — Intelligence** | AI assists (with guardrails), mobile apps, integrations | Autonomous clinical AI |

**MVP rule:** Cross-hospital double-booking prevention (`FR-APT-003`) is non-negotiable in Phase 1 — AI must not ship scheduling without it.

---

## 7. Documentation Maintenance by AI

When AI changes architecture-relevant behavior:

1. Propose updates to the specific `.ai/` doc (not ad-hoc READMEs).
2. Increment document version and note in `44` assumptions/open questions if new decisions are made.
3. Never delete requirement traceability IDs.

---

## 8. Related Documents

| Document | Relevance |
|----------|-----------|
| `35_Coding_Standards.md` | Code style, Git, PR workflow |
| `36_Security_Checklist.md` | Pre-merge security checks |
| `37_Testing_Strategy.md` | Test expectations |
| `40_Project_Roadmap.md` | Phase boundaries |
| `44_Final_Architecture_Summary.md` | Master index and contradictions |

---

## 9. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial AI project rules |

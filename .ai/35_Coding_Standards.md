# 35 — Coding Standards

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `01_Project_Vision.md`, `02_Product_Requirements.md`, architecture docs `07`–`15`, backend docs `16`–`25`

---

## 1. Purpose

Define **development workflow**, **Git strategy**, **coding principles**, and **review standards** for HC-DE. Technology choices reflect the planned stack documented in Phase 0.2–0.3 architecture (React, TypeScript, FastAPI, PostgreSQL).

---

## 2. Development Workflow

```mermaid
flowchart LR
    A[Pick issue / FR-ID] --> B[Branch from develop]
    B --> C[Implement + tests]
    C --> D[Self-review checklists]
    D --> E[Open PR]
    E --> F[Code review]
    F --> G[CI gates pass]
    G --> H[Merge to develop]
    H --> I[Release branch → main]
```

### 2.1 Daily Workflow

1. Sync `develop` before starting work.
2. Link work to requirement ID(s) in commit/PR body.
3. Run lint, typecheck, and relevant tests locally.
4. Complete module-appropriate items from `36_Security_Checklist.md` and `37_Testing_Strategy.md`.
5. Request review from domain owner (clinical flows vs LMS vs infra).

### 2.2 Definition of Done (Story Level)

- [ ] Acceptance criteria met and demonstrable
- [ ] RBAC enforced for new endpoints/screens
- [ ] Audit events emitted for sensitive actions (`FR-X-002`)
- [ ] Unit tests for business logic; integration tests for API/DB boundaries
- [ ] No critical/high security findings
- [ ] Documentation updated if behavior or API contract changed

---

## 3. Git Strategy

| Aspect | Standard |
|--------|----------|
| **Repository** | Monorepo (per `15_Sharing_Strategy.md` — apps + shared packages) |
| **Default branch** | `main` — production-ready, tagged releases |
| **Integration branch** | `develop` — latest integrated features |
| **Release tags** | Semver on `main` (e.g., `v1.2.0`) — see `38_Deployment_Strategy.md` |
| **Commit granularity** | Atomic, logically complete units |
| **History** | Linear preferred on `main`; merge commits acceptable on `develop` |

### 3.1 Branch Strategy

| Branch Pattern | Purpose | Base | Merge Target |
|----------------|---------|------|--------------|
| `main` | Production | — | — |
| `develop` | Integration | `main` | `main` (via release) |
| `feature/<ticket>-<short-desc>` | New features | `develop` | `develop` |
| `release/<version>` | Stabilization, version bump | `develop` | `main` + back-merge to `develop` |
| `hotfix/<ticket>-<short-desc>` | Production fixes | `main` | `main` + `develop` |

**Naming examples:**
- `feature/HC-142-cross-hospital-slot-guard`
- `release/1.3.0`
- `hotfix/HC-201-wa-template-encoding`

### 3.2 Protected Branch Rules

- `main` and `develop`: require PR, passing CI, at least one approval.
- No direct commits to `main` except release/hotfix merges.
- Force-push disabled on shared branches.

---

## 4. Commit Message Conventions

Use [Conventional Commits](https://www.conventionalcommits.org/) with optional scope:

```
<type>(<scope>): <subject>

[optional body]

[optional footer: FR-APT-003, Closes HC-142]
```

| Type | Use |
|------|-----|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `refactor` | Code change without behavior change |
| `test` | Tests only |
| `chore` | Tooling, deps |
| `security` | Security fix or hardening |

**Scopes (examples):** `web`, `api`, `appointments`, `lms`, `mcq`, `whatsapp`, `auth`, `cms`

**Examples:**
```
feat(appointments): block double-booking across hospitals

Enforces FR-APT-003 at slot reservation time with hospital-scoped
availability rules.

FR-APT-003
```

---

## 5. Coding Principles

Aligned with `01_Project_Vision.md` §8 Guiding Principles and `02` NFR-012:

1. **Doctor as system owner** — UI and APIs reflect doctor-centric control; hospitals are contexts.
2. **Patient safety first** — Validate clinical-adjacent inputs; never silent failures on booking/consent.
3. **Progressive disclosure** — Simple public surfaces; complexity in authenticated areas.
4. **Module boundaries** — Appointments, LMS, messaging, CMS interact via defined APIs/events, not shared DB tables from UI.
5. **Auditability by default** — Sensitive mutations log actor, timestamp, entity, action.
6. **Minimize scope** — Smallest correct change; no drive-by refactors.
7. **Timezone correctness** — All datetime storage UTC; display per hospital timezone (`FR-X-007`).

---

## 6. Language & Framework Conventions

*From planned architecture (Phase 0.2–0.3). Formal detail in `11_Frontend_Architecture.md`, `16_Backend_Preparation.md`.*

### 6.1 Frontend — React + TypeScript

| Area | Convention |
|------|------------|
| **Framework** | React 18+ with TypeScript strict mode |
| **Routing** | File-based or configured routes per portal (public, doctor, patient, student) |
| **Styling** | Design system in shared package; consistent tokens |
| **State** | Server state via query library; client UI state local or context per `13_State_Management.md` |
| **Forms** | Schema validation (e.g., Zod) aligned with API contracts |
| **Accessibility** | WCAG 2.1 AA targets on public and portal flows (`FR-WEB-006`, `NFR-008`) |
| **i18n** | Externalized strings; RTL-ready where needed |

### 6.2 Backend — FastAPI (Python)

| Area | Convention |
|------|------------|
| **Structure** | Domain modules (appointments, lms, messaging, etc.) |
| **Validation** | Pydantic v2 models for request/response |
| **API style** | REST, versioned (`/api/v1/...`) per `18_API_Preparation.md` |
| **Auth** | JWT/session per `19_Authentication_Strategy.md`; RBAC on every protected route |
| **DB access** | SQLAlchemy 2.x or async equivalent; migrations via Alembic |
| **Errors** | Consistent error envelope; no stack traces to clients |
| **Logging** | Structured JSON; no PHI in log messages |

### 6.3 Database — PostgreSQL

- Normalized relational model with clear tenant/hospital scoping columns.
- Soft-delete where audit requires retention.
- Indexes on foreign keys and common query paths (slot search `NFR-005`).

### 6.4 Shared Packages (Monorepo)

Per `15_Sharing_Strategy.md`:

- `@hc-de/types` — Shared TypeScript types generated from or aligned with OpenAPI.
- `@hc-de/ui` — Shared components.
- `@hc-de/utils` — Date/timezone, formatting, validation helpers.

---

## 7. Pull Request Standards

### 7.1 PR Title

Same format as commit subject: `feat(appointments): block cross-hospital conflicts`

### 7.2 PR Description Template

```markdown
## Summary
Brief description of change.

## Requirements
- FR-APT-003

## Type of change
- [ ] Feature / Bug fix / Refactor / Docs / Security

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual test steps: ...

## Security & Compliance
- [ ] RBAC verified
- [ ] Audit events verified (if applicable)
- [ ] No PHI in logs/templates

## Screenshots / API examples
(if UI or contract change)
```

### 7.3 PR Size Guidelines

- Prefer PRs < 400 lines of meaningful diff.
- Split large features: schema → API → UI → notifications.

---

## 8. Code Review Checklist

### 8.1 Reviewer — All PRs

- [ ] Matches `.ai/` architecture and current phase scope
- [ ] Clear requirement traceability
- [ ] Tests adequate for risk level
- [ ] No secrets, hardcoded credentials, or real PHI in fixtures
- [ ] Error handling does not leak internal details

### 8.2 Reviewer — Backend

- [ ] Authorization on every endpoint
- [ ] Input validation complete
- [ ] Idempotency where needed (webhooks, payments)
- [ ] Database transactions for multi-step mutations
- [ ] Migrations reversible or documented

### 8.3 Reviewer — Frontend

- [ ] Loading, empty, and error states
- [ ] Mobile-responsive for patient/student flows (`NFR-007`)
- [ ] Keyboard navigation and labels on forms
- [ ] No sensitive data in URL query params

### 8.4 Reviewer — Healthcare-Specific

- [ ] WhatsApp content is template-safe (no PHI)
- [ ] Consent checks before messaging/document share
- [ ] Hospital context preserved in appointment and admin views
- [ ] MCQ/assignment changes preserve integrity controls

---

## 9. Static Analysis & Formatting

| Tool | Scope |
|------|-------|
| ESLint + Prettier | TypeScript/React |
| Ruff or Black + isort | Python |
| mypy (strict modules) | Python types |
| pre-commit hooks | Format + lint before commit |

CI must fail on lint/type errors — see `37_Testing_Strategy.md` §CI gates.

---

## 10. Related Documents

| Document | Topic |
|----------|-------|
| `34_AI_Project_Rules.md` | AI assistant behavior |
| `36_Security_Checklist.md` | Security review |
| `37_Testing_Strategy.md` | Test requirements |
| `38_Deployment_Strategy.md` | Release process |
| `15_Sharing_Strategy.md` | Monorepo layout |

---

## 11. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial coding standards |

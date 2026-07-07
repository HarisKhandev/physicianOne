# 38 — Deployment Strategy

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `35_Coding_Standards.md`, `37_Testing_Strategy.md`, `16_Backend_Preparation.md`

---

## 1. Purpose

Deployment roadmap, **versioning**, **CI/CD preparation**, environment strategy, **rollback**, and **zero-downtime** approach for HC-DE. Planning only — no infrastructure-as-code in this phase.

---

## 2. Deployment Roadmap

| Stage | Milestone | Environments | Deliverables |
|-------|-----------|--------------|--------------|
| **D0 — Setup** | Repo + CI skeleton | dev | Lint, unit tests, Docker compose local |
| **D1 — Alpha** | Phase 1 MVP internal | dev, staging | Public site, booking, doctor dashboard |
| **D2 — Beta** | Phase 2 limited patients | staging | Patient portal, WhatsApp staging sandbox |
| **D3 — v1.0 GA** | Production launch | production | Full Phase 1–2 scope per roadmap |
| **D4 — v1.x** | Phase 3 LMS | production | LMS modules behind feature flags |
| **D5 — v2.0** | Operations + intelligence | production | Analytics depth, mobile, AI assists |

---

## 3. Versioning Strategy

### 3.1 Application (Monorepo)

**Semantic Versioning (Semver):** `MAJOR.MINOR.PATCH`

| Bump | When |
|------|------|
| MAJOR | Breaking API, auth model change, schema migration requiring downtime |
| MINOR | New module features, backward-compatible API additions |
| PATCH | Bug fixes, security patches |

- Single app version tag on `main` (e.g., `v1.3.0`) representing deployable release bundle.
- Individual packages may use internal versions if published.

### 3.2 API Versioning

Per `18_API_Preparation.md`:

- URL path versioning: `/api/v1/`, `/api/v2/`
- v1 supported minimum 12 months after v2 GA
- Deprecation headers: `Sunset`, `Deprecation`
- OpenAPI spec published per API version in staging

### 3.3 Database Migrations

- Alembic migrations numbered sequentially
- **Expand-contract** pattern for zero-downtime column changes
- Migration tested on staging copy before production

---

## 4. Environment Strategy

| Environment | Purpose | Data | Access |
|-------------|---------|------|--------|
| **dev** | Developer local + shared dev | Synthetic | Developers |
| **staging** | Pre-prod integration, E2E, UAT | Synthetic; prod-like volume optional | Team + stakeholders |
| **production** | Live system | Real PHI/PII | Restricted ops; break-glass logged |

**Rules:**
- No production PHI in dev/staging
- Staging mirrors production topology (scaled down)
- Feature flags default off in production until UAT sign-off

```mermaid
flowchart LR
    DEV[dev] --> STG[staging]
    STG --> PRD[production]
    FF[Feature Flags] --> STG
    FF --> PRD
```

---

## 5. CI/CD Preparation (GitHub Actions)

*Planning only — workflows to be implemented in Phase 1.*

### 5.1 Pipeline Stages

| Workflow | Trigger | Actions |
|----------|---------|---------|
| `ci-pr.yml` | PR to develop/main | Lint, typecheck, unit, integration |
| `ci-security.yml` | PR + weekly cron | Dependency audit, SAST |
| `deploy-staging.yml` | Merge to develop | Build, push images, deploy staging, E2E |
| `deploy-production.yml` | Tag `v*` on main | Manual approval, deploy prod, smoke tests |
| `db-migrate.yml` | Pre-deploy | Run migrations with backup checkpoint |

### 5.2 Artifact Strategy

- Container images: `hc-de-api`, `hc-de-web`, worker images for notifications
- Tag images with Git SHA and semver
- Immutable artifacts promoted staging → production (same SHA)

### 5.3 Secrets Management

- GitHub Environments: `staging`, `production` with required reviewers for prod
- Secrets: DB URLs, JWT keys, WhatsApp BSP keys, object storage credentials

---

## 6. Deployment Architecture (Target)

```mermaid
flowchart TB
    CDN[CDN / WAF] --> WEB[Web App Static/SSR]
    CDN --> API[API Load Balancer]
    API --> APP1[FastAPI Instance]
    API --> APP2[FastAPI Instance]
    APP1 --> PG[(PostgreSQL)]
    APP2 --> PG
    APP1 --> REDIS[(Redis Queue)]
    WORKER[Notification Worker] --> REDIS
    WORKER --> WA[WhatsApp BSP]
    APP1 --> S3[Object Storage]
```

---

## 7. Zero-Downtime Deployment Approach

### 7.1 Application Tier

- **Rolling deployment** — replace instances one at a time behind health checks
- Readiness probe: DB connection + migration version match
- Liveness probe: HTTP `/health`

### 7.2 Database Changes

1. **Expand** — add new column/table (nullable)
2. **Deploy** — dual-write or backfill job
3. **Contract** — remove old column in later release

### 7.3 Web Frontend

- Static assets version-hashed; CDN cache invalidation on deploy
- API backward compatibility during rolling deploy

### 7.4 Background Workers

- Graceful shutdown: finish in-flight jobs before SIGTERM timeout
- Idempotent job processing for notification retries

---

## 8. Rollback Strategy

| Failure Type | Rollback Action | RTO Target |
|--------------|-----------------|------------|
| Bad application build | Redeploy previous image tag | < 15 min |
| Failed migration | Restore DB snapshot + previous app | < 1 hr (plan-dependent) |
| Config error | Revert env vars / secrets version | < 15 min |
| WhatsApp template issue | Disable template flag; revert worker | < 5 min |

**Requirements:**
- Keep last **N=3** production image tags readily deployable
- Automated pre-deploy DB snapshot (production)
- Runbook in `43_Maintenance_Guide.md`
- Post-incident: forward-fix preferred after rollback if data migrated

---

## 9. Release Process

1. Cut `release/x.y.z` from `develop`
2. Freeze features; bugfix only on release branch
3. Full regression on staging
4. Security + load test sign-off
5. Merge to `main`, tag `vx.y.z`
6. Deploy production (approved)
7. Back-merge release branch to `develop`
8. Monitor 24h — error rate, booking success, WhatsApp delivery

---

## 10. Monitoring Post-Deploy

- Synthetic check: public site + book slot (staging account) every 5 min
- Alert on 5xx rate, p95 latency, failed WhatsApp jobs
- Dashboard: deployment marker overlay on metrics

---

## 11. Related Documents

| Document | Topic |
|----------|-------|
| `37_Testing_Strategy.md` | CI gates |
| `39_Risk_Assessment.md` | Deployment risks |
| `43_Maintenance_Guide.md` | Operations |
| `40_Project_Roadmap.md` | Release alignment |

---

## 12. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial deployment strategy |

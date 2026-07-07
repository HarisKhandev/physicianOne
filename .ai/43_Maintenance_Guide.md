# 43 — Maintenance Guide

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `38_Deployment_Strategy.md`, `36_Security_Checklist.md`, `39_Risk_Assessment.md`

---

## 1. Purpose

**Ongoing maintenance procedures** for HC-DE after launch — monitoring, dependencies, backups, incidents, onboarding, and documentation upkeep.

---

## 2. Maintenance Organization

| Role | Responsibility |
|------|----------------|
| **Platform owner** | Doctor or delegated tech lead — priority calls |
| **On-call engineer** | Incident first response |
| **Compliance owner** | Audit, retention, breach notification |
| **Content lead** | CMS, course updates |
| **Hospital coordinators** | Staff onboarding per site |

---

## 3. Monitoring & Alerting

### 3.1 Metrics to Monitor

| Category | Metrics | Alert Threshold (Initial) |
|----------|---------|---------------------------|
| **Availability** | Uptime, health check | < 99.5% monthly (`NFR-004`) |
| **API** | p95 latency, 5xx rate | p95 > 2s; 5xx > 1% for 5 min |
| **Appointments** | Booking success rate | Drop > 5% vs 7-day baseline |
| **WhatsApp** | Delivery failure rate | > 3% for 15 min |
| **Workers** | Queue depth, job failures | Depth > 1000; failure spike |
| **Database** | Connections, slow queries | Connections > 80% pool |
| **Storage** | Disk, object storage usage | > 85% capacity |

### 3.2 Logging

- Centralized structured logs (JSON)
- **No PHI in logs** — entity IDs only
- Retain per `NFR-009` (7-year assumption — legal verify)
- Audit log separate from operational logs

### 3.3 Dashboards

- Operations dashboard: infra + booking funnel
- Doctor dashboard analytics: product metrics (not ops)
- Deployment markers on all ops dashboards

---

## 4. Alerting Escalation

```mermaid
flowchart TD
    ALERT[Alert fired] --> L1[On-call engineer]
    L1 -->|15 min unresolved| L2[Tech lead]
    L2 -->|30 min P1| L3[Platform owner + compliance if PHI]
    L1 --> RUNBOOK[Execute runbook]
    RUNBOOK --> RES[Resolve + postmortem]
```

| Severity | Examples | Response SLA |
|----------|----------|--------------|
| **P1** | Production down, PHI breach suspected | 15 min acknowledge |
| **P2** | Booking broken, WA stopped | 30 min |
| **P3** | Non-critical feature degraded | Next business day |
| **P4** | Cosmetic, low traffic | Backlog |

---

## 5. Dependency Updates

### 5.1 Cadence

| Type | Frequency | Process |
|------|-----------|---------|
| **Security patches** | Within 72h of critical CVE | Hotfix branch |
| **Minor/patch deps** | Monthly | Renovate/Dependabot PR |
| **Major upgrades** | Quarterly review | Staging soak 1 week |
| **Node/Python runtime** | Semi-annual | CI matrix update first |

### 5.2 Rules

- Never auto-merge major version bumps
- Run full CI + smoke E2E on staging after dependency batch
- Pin production images to tested artifact SHA

---

## 6. Backup Verification

| Asset | Backup Frequency | Verification |
|-------|------------------|--------------|
| PostgreSQL | Daily full + WAL continuous | **Quarterly restore test** |
| Object storage | Versioning + cross-region | Sample restore monthly |
| Secrets/config | Version controlled (non-secret) + vault backup | Document recovery |
| Audit logs | Replicated to WORM/archive | Integrity check monthly |

**RPO/RTO:** Define when jurisdiction confirmed (`NFR-011`) — target RPO ≤ 1h, RTO ≤ 4h for Phase 2+ production.

---

## 7. Incident Response

### 7.1 Incident Types

- Service outage
- Security breach / suspected PHI exposure
- WhatsApp BSP suspension
- Data corruption
- Failed deployment

### 7.2 Response Steps

1. **Detect & triage** — assign severity
2. **Contain** — rollback, disable feature flag, block IP
3. **Communicate** — internal status; patient/doctor comms if user-facing
4. **Eradicate & recover** — fix forward or rollback (`38`)
5. **Post-incident review** — within 5 business days; update `39` risk register

### 7.3 Breach Notification

- Compliance owner leads
- Follow jurisdiction breach notification timelines (pending `OQ-001`)
- Preserve audit logs and evidence chain

---

## 8. Routine Maintenance Windows

| Task | Schedule |
|------|----------|
| DB vacuum/analyze | Weekly automated |
| SSL cert renewal | Auto via provider; alert 30d before expiry |
| Log rotation/archival | Daily |
| Staging DB refresh | Weekly from anonymized snapshot |
| Penetration test | Annual |
| DR drill | Semi-annual |

Prefer zero-downtime deploys; scheduled maintenance announced 72h ahead if unavoidable.

---

## 9. Content & Staff Onboarding

### 9.1 Content Maintenance

| Content Type | Owner | Review Cycle |
|--------------|-------|--------------|
| Public website / SEO | CMS editor | Quarterly |
| Course materials | Doctor / TA | Per semester |
| MCQ banks | Instructor | After each exam cycle |
| WhatsApp templates | Admin + compliance | Per Meta approval |

### 9.2 Staff Onboarding Checklist

- [ ] RBAC role assigned with hospital scope
- [ ] Training: booking check-in, no PHI in WhatsApp
- [ ] MFA enabled for admin roles
- [ ] Signed acceptable use policy
- [ ] Test account walkthrough on staging

### 9.3 Student Cohort Onboarding

- Bulk enroll via cohort import
- Welcome notification (email/in-app)
- LMS orientation module

---

## 10. Documentation Maintenance

| Document Set | Update Trigger | Owner |
|--------------|------------------|-------|
| `.ai/` architecture | Phase change, major ADR | Architecture |
| Runbooks (`43` appendices) | After each P1/P2 incident | Ops |
| OpenAPI spec | Every API release | Backend |
| User guides | UI change per module | Product |
| Compliance policies | Legal/regulatory change | Compliance |

**Rule:** Code changes that alter architecture require `.ai/` update in same release or follow-up PR within 1 sprint.

---

## 11. Performance & Capacity Review

- **Monthly:** Review booking volume, storage growth, API p95
- **Quarterly:** Capacity forecast; scale plan
- **Annual:** Cost optimization (CDN, video, WA volume)

---

## 12. End-of-Life & Deprecation

- API sunset per `38` — minimum 12-month notice
- Feature flags removed 2 releases after GA of replacement
- Patient data export before account closure

---

## 13. Related Documents

| Document | Topic |
|----------|-------|
| `38_Deployment_Strategy.md` | Rollback |
| `36_Security_Checklist.md` | Security ops |
| `39_Risk_Assessment.md` | Risk updates |
| `44_Final_Architecture_Summary.md` | Doc index |

---

## 14. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial maintenance guide |

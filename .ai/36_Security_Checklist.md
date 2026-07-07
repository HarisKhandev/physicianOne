# 36 — Security Checklist

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `02_Product_Requirements.md` (NFR-001–003, FR-X-002, FR-WA-*), `19_Authentication_Strategy.md`, `20_File_Upload_System.md`, `23_WhatsApp_System.md`

---

## 1. Purpose

Comprehensive **security checklist** for a healthcare digital platform handling PHI, educational records, and messaging at scale. Aligns with OWASP ASVS principles, healthcare privacy expectations, and HC-DE requirements.

---

## 2. Pre-Launch Security Review

Complete before any production release. Sign-off required from technical lead and compliance owner.

### 2.1 Governance

- [ ] Target jurisdiction declared (`OQ-001`) — HIPAA, GDPR, local health law mapped to controls
- [ ] Data Processing Agreement / BAA in place with cloud and subprocessors
- [ ] Threat model documented for Phase 1 scope (booking, auth, dashboard)
- [ ] Incident response plan tested (`43_Maintenance_Guide.md`)
- [ ] Security training completed for staff with admin access

### 2.2 Infrastructure

- [ ] TLS 1.2+ everywhere (`NFR-001`); HSTS enabled on production
- [ ] Encryption at rest for PHI and backups (`NFR-002`)
- [ ] Secrets in vault/KMS — not in repo or env files committed to Git
- [ ] Network segmentation: DB not publicly accessible
- [ ] WAF / rate limiting on public endpoints
- [ ] DDoS mitigation at CDN/load balancer
- [ ] Separate dev/staging/production environments; no production data in lower envs

---

## 3. OWASP-Aligned Checklist

### 3.1 A01 — Broken Access Control

- [ ] RBAC enforced on all API routes and UI routes (`FR-X-001`)
- [ ] Hospital-scoped data isolation verified (staff cannot access other hospitals without role)
- [ ] Patient can only access own appointments/documents
- [ ] Student can only access enrolled courses
- [ ] Doctor delegation roles cannot escalate privileges
- [ ] IDOR tests on all resource IDs (appointments, documents, submissions)
- [ ] Admin break-glass accounts logged and time-limited

### 3.2 A02 — Cryptographic Failures

- [ ] Passwords hashed with Argon2id or bcrypt (work factor documented)
- [ ] JWT signing keys rotated on schedule
- [ ] Sensitive fields encrypted at application level where required
- [ ] No PHI in URL paths or query strings

### 3.3 A03 — Injection

- [ ] Parameterized queries / ORM only — no raw SQL concatenation
- [ ] Input validation on all API boundaries (Pydantic)
- [ ] CMS content sanitized against XSS
- [ ] MCQ rich text and assignment content sanitized

### 3.4 A04 — Insecure Design

- [ ] Cross-hospital double-booking prevented at design level (`FR-APT-003`)
- [ ] WhatsApp limited to templates — not free-form PHI channel
- [ ] Consent captured before messaging (`FR-WA-002`, `NFR-003`)
- [ ] Account lifecycle: suspend, delete, export (`FR-X-003`)

### 3.5 A05 — Security Misconfiguration

- [ ] Default credentials removed
- [ ] Error pages do not expose stack traces
- [ ] CORS restricted to known origins
- [ ] Security headers: CSP, X-Frame-Options, X-Content-Type-Options
- [ ] Debug mode disabled in production

### 3.6 A06 — Vulnerable Components

- [ ] Dependency scanning in CI (npm audit, pip-audit, Snyk/Dependabot)
- [ ] Critical CVEs remediated or accepted with documented exception
- [ ] Pin and review major dependency upgrades

### 3.7 A07 — Authentication Failures

- [ ] MFA available for doctor and admin accounts (required for production admin)
- [ ] Session timeout and refresh token rotation
- [ ] Account lockout / rate limit on login
- [ ] Password reset secure (time-limited token, no user enumeration)
- [ ] Patient identity verification level defined (`OQ-006`)

### 3.8 A08 — Software/Data Integrity

- [ ] CI pipeline verifies build artifacts
- [ ] Webhook signatures verified (WhatsApp, payment gateway)
- [ ] Signed URLs for document download with expiry

### 3.9 A09 — Logging & Monitoring Failures

- [ ] Audit log for sensitive actions (`FR-X-002`, `NFR-009`)
- [ ] Centralized log aggregation; retention per policy (7-year assumption — legal verify)
- [ ] Alerting on auth anomalies, mass export, admin privilege changes
- [ ] **No PHI in application logs** — use entity IDs only

### 3.10 A10 — SSRF

- [ ] URL fetchers (webhooks, CMS embeds) allowlist destinations
- [ ] Internal metadata endpoints blocked from user-controlled URLs

---

## 4. PHI & Data Protection

| Control | Checklist |
|---------|-----------|
| **Data classification** | PHI, PII, education records, operational metadata classified |
| **Minimization** | Collect only fields required for feature |
| **Retention** | Policies per data type; automated purge where legal |
| **Export** | Patient data export on request (jurisdiction-dependent) |
| **Deletion** | Soft-delete with audit; hard-delete per legal hold rules |
| **Backup encryption** | Backups encrypted; restore tested quarterly |
| **Cross-border transfer** | Documented if hosting outside patient country |
| **De-identification** | Analytics use aggregated or de-identified data |

---

## 5. Authentication & Authorization

Per `19_Authentication_Strategy.md`:

- [ ] Separate auth flows or clear role separation: patient, student, staff, doctor
- [ ] JWT claims include role, hospital scope, session ID
- [ ] API authorization middleware cannot be skipped per-route accidentally
- [ ] Service-to-service auth for internal jobs (notification worker, MCQ grader)
- [ ] OAuth/OIDC ready for future hospital SSO (optional)

**Role matrix spot-checks:**

| Action | Doctor | Hospital Staff | Patient | Student |
|--------|--------|----------------|---------|---------|
| View all hospitals' schedule | ✓ | Scoped | ✗ | ✗ |
| Book appointment | ✓ | ✓ (on behalf) | ✓ | ✗ |
| View MCQ exam bank | ✓ | ✗ | ✗ | During exam only |
| Send WhatsApp template | ✓ | ✓ (if delegated) | ✗ | ✗ |

---

## 6. WhatsApp Security

Per `23_WhatsApp_System.md` and `FR-WA-*`:

- [ ] Only **pre-approved Meta templates** for outbound messages
- [ ] Template variables contain **no PHI** — use patient first name + date/time + hospital name only as policy allows
- [ ] Opt-in/opt-out with timestamp and channel stored (`FR-WA-002`)
- [ ] Full outbound message log with delivery status (`FR-WA-004`)
- [ ] BSP API keys rotated; webhook signature validation
- [ ] Rate limits to prevent abuse and BSP suspension
- [ ] Staff guidance documented: no clinical advice via WhatsApp
- [ ] Two-way WhatsApp (Phase 2+) — inbox access RBAC, no auto-PHI replies

```mermaid
flowchart LR
    EVT[Appointment Event] --> TPL[Template Engine]
    TPL --> VAL{PHI-free?}
    VAL -->|No| BLOCK[Block + alert]
    VAL -->|Yes| CONSENT{Opted in?}
    CONSENT -->|No| SKIP[Skip WA]
    CONSENT -->|Yes| SEND[Send via BSP]
    SEND --> LOG[Audit + delivery log]
```

---

## 7. File Upload Security

Per `20_File_Upload_System.md` and `FR-X-006`:

- [ ] Allowlist MIME types and extensions (PDF, JPG, PNG, DOCX for assignments)
- [ ] Max file size enforced server-side
- [ ] Virus/malware scan on upload (ClamAV or cloud scanner)
- [ ] Store in private object storage — not webroot
- [ ] Signed download URLs; authorization check before sign
- [ ] Separate buckets/prefixes: patient documents vs assignment submissions
- [ ] Image re-encoding to strip EXIF/metadata where appropriate
- [ ] No executable uploads; Content-Disposition: attachment

---

## 8. Audit Logging Requirements

| Event Category | Examples | Required Fields |
|----------------|----------|-----------------|
| **Auth** | Login, logout, failed login, MFA | actor_id, IP, user_agent, timestamp |
| **Clinical-adjacent** | Appointment create/cancel, document share | actor, patient_id, hospital_id, before/after |
| **Messaging** | WhatsApp send, opt-in/out | template_id, recipient_hash, status |
| **Education** | Grade change, exam start/submit | student_id, assessment_id, score_delta |
| **Admin** | Role change, user suspend | admin_id, target_id, old_role, new_role |

- [ ] Logs append-only or WORM storage for compliance tier
- [ ] Authorized admins can search/export audit trail
- [ ] Tamper detection or centralized SIEM integration (Phase 4+)

---

## 9. MCQ & LMS Integrity Security

- [ ] Exam mode disables copy/paste and tab-switch logging (best-effort web)
- [ ] Server-side timer authority — client clock not trusted
- [ ] Question randomization seed server-side (`FR-MCQ-003`)
- [ ] Attempt limits enforced server-side (`FR-MCQ-005`)
- [ ] Grade changes audited
- [ ] Video access tokens short-lived (`FR-VID-004`)

---

## 10. API Security

- [ ] Versioned API (`/api/v1/`)
- [ ] Rate limiting per IP and per user
- [ ] Pagination max limits enforced
- [ ] OpenAPI docs not public in production (or redacted)
- [ ] CORS and CSRF protections on cookie-based flows

---

## 11. Pre-Release Security Testing

| Activity | When |
|----------|------|
| SAST | Every PR |
| DAST | Staging pre-release |
| Penetration test | Before v1 production; annual thereafter |
| RBAC matrix test | Each major module release |
| WhatsApp template review | Each new template |

---

## 12. Related Documents

| Document | Topic |
|----------|-------|
| `37_Testing_Strategy.md` | Security test automation |
| `38_Deployment_Strategy.md` | Secure deployment |
| `39_Risk_Assessment.md` | Risk register |
| `43_Maintenance_Guide.md` | Incident response |

---

## 13. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial security checklist |

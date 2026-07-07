# 41 — Future AI Features

**Document Version:** 0.1 (Phase 0.6 — Final Architecture)  
**Status:** Draft  
**Last Updated:** 2026-06-28  
**Depends On:** `01_Project_Vision.md` §13, `02_Product_Requirements.md` §7, `34_AI_Project_Rules.md`

---

## 1. Purpose

Document **future AI integration** possibilities for HC-DE with **ethical and compliance guardrails**, and **architecture hooks** for Phase 5 delivery. AI diagnosis and autonomous clinical decision support remain **out of scope** (`02` §7).

---

## 2. AI Strategy Principles

1. **Human-in-the-loop** — AI suggests; licensed clinicians and instructors decide.
2. **No autonomous clinical decisions** — Triage bots guide to booking/portal, not diagnosis.
3. **PHI minimization** — AI prompts use de-identified or minimum necessary context.
4. **Auditability** — Log model version, prompt hash, output, human override.
5. **Phase-gated** — No production AI until Phase 5 and compliance review complete.

---

## 3. Future AI Use Cases

### 3.1 AI-Assisted MCQ Generation

| Aspect | Design |
|--------|--------|
| **User** | Doctor, teaching assistant |
| **Input** | Lecture transcript, learning objectives, difficulty tier |
| **Output** | Draft questions + distractors + rationale |
| **Workflow** | Generate → instructor review → publish to question bank |
| **Requirements link** | FR-MCQ-001 |
| **Integrity** | AI drafts never enter live exams without human approval |

**Architecture hook:** MCQ module exposes `draft` status; batch import API; version history on questions.

---

### 3.2 Patient Triage Chatbot (Guardrailed)

| Aspect | Design |
|--------|--------|
| **User** | Public site / patient portal visitors |
| **Purpose** | Symptom routing to appropriate appointment type or emergency disclaimer |
| **Must NOT** | Diagnose, prescribe, or replace clinician judgment |
| **Escalation** | Emergency keywords → static urgent care message + local emergency numbers |
| **PHI** | Session anonymous until authenticated; no symptom details in logs |

```mermaid
flowchart TD
    USER[Patient message] --> BOT[Guardrailed bot]
    BOT --> SAFE{Safety classifier}
    SAFE -->|Emergency| EMRG[Static emergency response]
    SAFE -->|Routine| ROUTE[Suggest appointment type]
    ROUTE --> BOOK[Booking CTA]
    BOT --> AUDIT[Audit log - no PHI]
```

---

### 3.3 Content Summarization

| Aspect | Design |
|--------|--------|
| **Use** | Lecture summaries, CMS blog drafts, announcement shortening |
| **User** | Doctor, CMS editors |
| **Review** | Required before publish (`FR-CMS-003` workflow) |
| **Medical accuracy** | Disclaimer; clinician must verify clinical content |

---

### 3.4 Scheduling Optimization

| Aspect | Design |
|--------|--------|
| **Use** | Suggest slot templates, predict no-shows, optimize hospital allocation |
| **Data** | Historical appointments, no-show rates (`FR-ANL-001`) |
| **Output** | Recommendations on doctor dashboard — not auto-applied |
| **Transparency** | Show factors influencing suggestion |

---

### 3.5 Assignment Feedback Assist

| Aspect | Design |
|--------|--------|
| **Use** | Draft feedback on student submissions |
| **User** | Instructor/TA |
| **Constraint** | Instructor edits and submits final grade (`FR-ASG-004`) |
| **Plagiarism** | Future third-party integration (`FR-ASG-006`) — not generative substitute |

---

### 3.6 WhatsApp / Notification Personalization (Non-PHI)

| Aspect | Design |
|--------|--------|
| **Use** | Optimize send times, A/B template wording (Meta-approved templates only) |
| **Constraint** | No free-form AI-generated WhatsApp body (`FR-WA-003`) |

---

## 4. Ethical & Compliance Guardrails

| Guardrail | Implementation |
|-----------|----------------|
| **Regulatory** | BAA/DPA with AI vendor if PHI processed |
| **Consent** | Explicit opt-in for AI features processing user content |
| **Bias monitoring** | Review triage routing fairness across demographics |
| **Model versioning** | Pin models; document changes |
| **Right to human review** | Patients can request human contact |
| **Education fairness** | No AI-only grading without disclosure |
| **Data retention** | AI interaction logs per jurisdiction policy |

---

## 5. Architecture Hooks (From Prior Planning)

*References Phase 0.2–0.3 architecture when available.*

| Hook | Location | Purpose |
|------|----------|---------|
| **Event bus / queue** | Notification worker pattern | Async AI jobs |
| **Feature flags** | All portals | Gradual AI rollout |
| **Plugin service boundary** | Backend `ai/` module | Swap LLM providers |
| **Content draft states** | CMS, MCQ | Human review pipeline |
| **Audit service** | Cross-cutting | AI decision traceability |
| **De-identification pipeline** | Analytics | Training data export |

```mermaid
flowchart LR
    APP[HC-DE Modules] --> AISVC[AI Service Layer]
    AISVC --> LLM[LLM Provider API]
    AISVC --> AUDIT[Audit Log]
    AISVC --> REV[Human Review UI]
    REV --> APP
```

---

## 6. Phase 5 Delivery Sequence

| Order | Feature | Prerequisite |
|-------|---------|--------------|
| 1 | Content summarization (CMS) | CMS Phase 4 stable |
| 2 | MCQ draft generation | MCQ bank + instructor UI |
| 3 | Scheduling recommendations | Analytics history ≥6 months |
| 4 | Triage chatbot (public) | Legal review + safety testing |
| 5 | Assignment feedback assist | LMS grading stable |

---

## 7. Out of Scope (Explicit)

- AI diagnosis or treatment recommendations
- Autonomous WhatsApp clinical conversations
- Student exam grading without instructor involvement
- Training custom models on production PHI without legal approval

---

## 8. Related Documents

| Document | Topic |
|----------|-------|
| `34_AI_Project_Rules.md` | Dev-time AI rules |
| `36_Security_Checklist.md` | AI data handling |
| `39_Risk_Assessment.md` | AI-related risks |
| `40_Project_Roadmap.md` | Phase 5 timing |

---

## 9. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 0.1 | 2026-06-28 | Initial future AI features doc |

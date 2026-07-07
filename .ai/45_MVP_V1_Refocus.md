# 45 — MVP v1.0 Product Refocus

**Document Version:** 1.0  
**Status:** Implemented (frontend)  
**Last Updated:** 2026-06-29  
**Depends On:** `01_Project_Vision.md`, `02_Product_Requirements.md`, `40_Project_Roadmap.md`

---

## 1. Decision

PhysicianOne MVP v1.0 targets **one consultant physician** (Dr. Mohsin Masud), not a hospital ERP or full LMS.

**Three weekly goals:**
1. Appointment & slot management
2. Patient communication (WhatsApp broadcast)
3. Medical education (lectures, MCQs, assignments)

**Roles in MVP:** Doctor, Patient, Student only.

---

## 2. Navigation Model

Doctor sidebar reduced from 40+ items to **6 items**. Full legacy navigation preserved in codebase; toggle via `NEXT_PUBLIC_MVP_MODE=false`.

See `frontend/MVP_V1_AUDIT.md` and `frontend/FUTURE_ROADMAP.md`.

---

## 3. Alignment with Roadmap

This refocus implements **MVP-P1** scope from `02_Product_Requirements.md` §10.1 plus education surfaces already built — deferring Practice Management depth, admin portal, and EMR-style modules to Phase 4 per `40_Project_Roadmap.md`.

---

## 4. Document Control

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-06-29 | MVP v1.0 frontend refocus documented |

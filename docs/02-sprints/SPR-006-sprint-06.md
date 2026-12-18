# 🏃 Sprint 06 — Resume & Credentials

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-006 |
| **Document** | Sprint 06 |
| **Version** | 1.1 |
| **Status** | Completed |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | GOV-002 Master Document, PRD-002 Product Roadmap, PRD-003 Product Backlog, PRD-004 Release Plan, BRAND-001 Visual Identity, SPR-005 Sprint 05, STD-004 Git Standard, STD-007 Coding Standard |
| **Created** | December 17, 2026 |
| **Last Updated** | December 18, 2026 |

---

# 🎯 Sprint Overview

| Property | Value |
|----------|-------|
| **Sprint Number** | Sprint 06 |
| **Sprint Name** | Resume & Credentials (`EP-008`) |
| **Target Release** | `v0.8.0-beta` |
| **Branch** | `feature/sprint-06-resume` |
| **Status** | Completed |
| **Start Date** | December 17, 2026 |
| **End Date** | December 18, 2026 |

---

# 🏁 Sprint Goal

Deliver a structured, recruiter- and client-ready **Resume & Credentials Experience** (`/resume`) presenting **José Carlos Joaquín Vázquez's** engineering experience, technical stack, academic education, certifications, courses with verifiable credentials, and CV access/download option under the NOVA Design System (`BRAND-001`) and Angular 21 SSG.

---

# 📋 Sprint Scope (`EP-008`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-036** | EP-008 | As a hiring manager, tech lead, or prospective client, I want to review a clear summary of professional experience, key roles, and engineering highlights so that I can quickly evaluate relevant background. | High | ✅ Done |
| **US-037** | EP-008 | As a visitor reviewing technical qualifications, I want to inspect organized skills, academic education, certifications, and verifiable courses so that I can verify formal training and core capabilities. | High | ✅ Done |
| **US-038** | EP-008 | As a recruiter or collaborator, I want a clear option to download or access the CV / resume resource and navigate to `/portfolio` or `/contact` so that I can follow up easily. | High | ✅ Done |
| **US-039** | EP-008 | As a user on any device or theme mode, I want `/resume` to render cleanly in Light and Dark themes, expose route SEO/Open Graph metadata, and prerender via Angular SSG (`npm run build`). | High | ✅ Done |

## Out of Scope

- Interactive resume builder or dynamic PDF generation engine inside the browser.
- Contact form submission logic (`EP-009` — `v0.9.0-rc`).
- Final SEO/performance/analytics audit (`EP-010` — `v1.0.0`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-06-01** | US-036, US-037 | Define typed resume domain models (`ResumeHeroContent`, `ResumeExperienceItem`, `ResumeEducationItem`, `ResumeCertificationItem`, `ResumeCourseItem`, `ResumeSkillGroup`, `ResumeCvAction`, `CertificatePreviewItem`) in `src/app/features/resume/models/resume.model.ts`. | Architecture | ✅ Done |
| **TSK-06-02** | US-036, US-037, US-038 | Create structured resume dataset (`resume.data.ts`) with verified experience, grouped skills (`PHP / Laravel` under Backend), education, ELASH II B1 certification metadata, completed/in-progress courses, and CV action metadata. | Data / Content | ✅ Done |
| **TSK-06-03** | US-036, US-038 | Build **Resume Hero & CV Actions** (`resume-hero`) presenting professional summary, key highlights, and CV download/view + navigation actions. | UI / Feature | ✅ Done |
| **TSK-06-04** | US-036 | Build **Experience Timeline** (`resume-experience`) displaying roles, periods, responsibilities, and measurable engineering highlights. | UI / Feature | ✅ Done |
| **TSK-06-05** | US-037 | Build **Skills, Education & Credentials** (`resume-credentials`) with grouped skills, education, certifications, courses (`completed` / `in-progress`), and a shared Signal-driven certificate preview modal. | UI / Feature | ✅ Done |
| **TSK-06-06** | US-038 | Add **Resume Closing CTA** (`resume-cta`) guiding visitors to `/contact` or `/portfolio`. | UX / Navigation | ✅ Done |
| **TSK-06-07** | US-039 | Assemble `resume-page`, configure route SEO/Open Graph metadata (`Title`, `Meta`), verify `/resume` routing, store WebP certificates under `src/assets/certificates/`, and validate `npm run build` SSG prerendering with `afterNextRender`. | SSG / SEO | ✅ Done |
| **TSK-06-08** | All | Update `SPR-006`, `PRD-003`, and `README.md` indexes upon completion before merging `feature/sprint-06-resume` into `develop` and tagging `v0.8.0-beta`. | Documentation | ✅ Done |

---

# 📦 Deliverables & Verification Notes

- **Credentials & Assets:** Added 7 completed course constancias (Fundación Carlos Slim, freeCodeCamp, Código Facilito, Udemy) plus ELASH II B1 certification support using `.webp` assets stored in `src/assets/certificates/`, verification folios/codes, and external verification URLs.
- **In-Progress Tracking:** Registered *Foundational C# with Microsoft Certification* (freeCodeCamp & Microsoft Learn) and *Fundamentos de Python 1* (Cisco Networking Academy & Python Institute) with `in-progress` status for follow-up in future sprints.
- **Release Readiness:** Feature work pushed on `feature/sprint-06-resume`; ready for merge into `develop` and release tag `v0.8.0-beta`.

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for headings, role titles, and section markers; `Inter` for descriptions, bullet points, and metadata.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` semantic tokens (`bg-nova-background`, `bg-nova-surface`, `bg-nova-card`, `border-nova-border`, `text-nova-title`, `text-nova-text`, `text-nova-primary`, `text-nova-secondary`).
- **Component Structure (`src/app/features/resume/`):**
  - Modular standalone components (`ChangeDetectionStrategy.OnPush`) under `pages/resume-page/` and `components/` (`resume-hero`, `resume-experience`, `resume-credentials`, `resume-cta`), keeping Flowbite initialization SSR/SSG-safe via `afterNextRender`.

---

# ✅ Definition of Done (DoD)

- [x] Core feature user stories (`US-036` – `US-039`) and implementation tasks (`TSK-06-01` – `TSK-06-07`) are implemented.
- [x] Experience items, skills, education, certifications, courses, modal previews, CV download action, and navigation CTAs render cleanly across mobile, tablet, and desktop viewports in Light and Dark modes.
- [x] `npm run build` completes cleanly for browser and server bundles without SSR/SSG runtime errors.
- [x] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [x] Documentation (`SPR-006`, `PRD-003`, `README.md`) is finalized prior to merging `feature/sprint-06-resume` into `develop` and tagging `v0.8.0-beta`.

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 17, 2026 | Initial Sprint 06 plan created for EP-008 Resume & Credentials (`v0.8.0-beta`). | José Carlos |
| 1.1 | December 18, 2026 | Marked EP-008 tasks and stories complete, fixed TSK-06-07 numbering, added credentials/assets notes, and prepared sprint closure for `v0.8.0-beta`. | José Carlos |

---

# 🌟 Closing Statement

> *"A well-structured record of real engineering work speaks louder than buzzwords."*
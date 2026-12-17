# 🏃 Sprint 06 — Resume & Credentials

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-006 |
| **Document** | Sprint 06 |
| **Version** | 1.0 |
| **Status** | In Progress |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | GOV-002 Master Document, PRD-002 Product Roadmap, PRD-003 Product Backlog, PRD-004 Release Plan, BRAND-001 Visual Identity, SPR-005 Sprint 05, STD-004 Git Standard, STD-007 Coding Standard |
| **Created** | December 17, 2026 |
| **Last Updated** | December 17, 2026 |

---

# 🎯 Sprint Overview

| Property | Value |
|----------|-------|
| **Sprint Number** | Sprint 06 |
| **Sprint Name** | Resume & Credentials (`EP-008`) |
| **Target Release** | `v0.8.0-beta` |
| **Branch** | `feature/sprint-06-resume` |
| **Status** | In Progress |
| **Start Date** | December 17, 2026 |
| **Target End Date** | December 18, 2026 |

---

# 🏁 Sprint Goal

Deliver a structured, recruiter- and client-ready **Resume & Credentials Experience** (`/resume`) presenting **José Carlos Joaquín Vázquez's** engineering experience, technical stack, academic education, certifications, and CV access/download option under the NOVA Design System (`BRAND-001`) and Angular 21 SSG.

---

# 📋 Sprint Scope (`EP-008`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-036** | EP-008 | As a hiring manager, tech lead, or prospective client, I want to review a clear summary of professional experience, key roles, and engineering highlights so that I can quickly evaluate relevant background. | High | 🔄 In Progress |
| **US-037** | EP-008 | As a visitor reviewing technical qualifications, I want to inspect organized skills, academic education, and certifications so that I can verify formal training and core capabilities. | High | ⏳ Planned |
| **US-038** | EP-008 | As a recruiter or collaborator, I want a clear option to download or access the CV / resume resource and navigate to `/portfolio` or `/contact` so that I can follow up easily. | High | ⏳ Planned |
| **US-039** | EP-008 | As a user on any device or theme mode, I want `/resume` to render cleanly in Light and Dark themes, expose route SEO/Open Graph metadata, and prerender via Angular SSG (`npm run build`). | High | ⏳ Planned |

## Out of Scope

- Interactive resume builder or dynamic PDF generation engine inside the browser.
- Contact form submission logic (`EP-009` — `v0.9.0-rc`).
- Final SEO/performance/analytics audit (`EP-010` — `v1.0.0`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-06-01** | US-036, US-037 | Define typed resume domain models (`ResumeHeroContent`, `ExperienceItem`, `EducationItem`, `CertificationItem`, `SkillGroup`, `ResumeCvAction`) in `src/app/features/resume/models/resume.model.ts`. | Architecture | ⏳ Planned |
| **TSK-06-02** | US-036, US-037, US-038 | Create structured resume dataset (`resume.data.ts`) with verified experience, core stack (.NET/C#, SQL Server, Python ETL, Angular, PHP/Laravel), education, certifications, and CV action metadata. | Data / Content | ⏳ Planned |
| **TSK-06-03** | US-036, US-038 | Build **Resume Hero & CV Actions** (`resume-hero`) presenting professional summary, key highlights, and CV download/view + navigation actions. | UI / Feature | ⏳ Planned |
| **TSK-06-04** | US-036 | Build **Experience Timeline** (`resume-experience`) displaying roles, periods, responsibilities, and measurable engineering highlights. | UI / Feature | ⏳ Planned |
| **TSK-06-05** | US-037 | Build **Skills, Education & Credentials** (`resume-credentials`) grouping technical skills, academic background, and certifications cleanly. | UI / Feature | ⏳ Planned |
| **TSK-06-06** | US-038 | Add **Resume Closing CTA** (`resume-cta`) guiding visitors to `/contact` or `/portfolio`. | UX / Navigation | ⏳ Planned |
| **TSK-07** | US-039 | Assemble `resume-page`, configure route SEO/Open Graph metadata (`Title`, `Meta`), verify `/resume` routing, and validate `npm run build` SSG prerendering with `afterNextRender`. | SSG / SEO | ⏳ Planned |
| **TSK-06-08** | All | Update `SPR-006`, `PRD-003`, and `docs/README.md` upon completion before merging `feature/sprint-06-resume` into `develop` and tagging `v0.8.0-beta`. | Documentation | ⏳ Planned |

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for headings, role titles, and section markers; `Inter` for descriptions, bullet points, and metadata.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` semantic tokens (`bg-nova-background`, `bg-nova-surface`, `bg-nova-card`, `border-nova-border`, `text-nova-title`, `text-nova-text`, `text-nova-primary`, `text-nova-secondary`).
- **Component Structure (`src/app/features/resume/`):**
  - Modular standalone components (`ChangeDetectionStrategy.OnPush`) under `pages/resume-page/` and `components/` (`resume-hero`, `resume-experience`, `resume-credentials`, `resume-cta`), keeping Flowbite initialization SSR/SSG-safe via `afterNextRender`.

---

# ✅ Definition of Done (DoD)

- [ ] Core feature user stories (`US-036` – `US-039`) and implementation tasks (`TSK-06-01` – `TSK-06-07`) are implemented.
- [ ] Experience items, skills, education, certifications, CV download action, and navigation CTAs render cleanly across mobile, tablet, and desktop viewports in Light and Dark modes.
- [ ] `npm run build` completes cleanly for browser and server bundles without SSR/SSG runtime errors.
- [ ] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [ ] Documentation (`SPR-006`, `PRD-003`, `docs/README.md`) is finalized prior to merging `feature/sprint-06-resume` into `develop` and tagging `v0.8.0-beta`.

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 17, 2026 | Initial Sprint 06 plan created for EP-008 Resume & Credentials (`v0.8.0-beta`). | José Carlos |

---

# 🌟 Closing Statement

> *"A well-structured record of real engineering work speaks louder than buzzwords."*
# 🏃 Sprint 02 — About Experience

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-002 |
| **Document** | Sprint 02 |
| **Version** | 1.0 |
| **Status** | Active |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | GOV-002 Master Document, PRD-002 Product Roadmap, PRD-003 Product Backlog, PRD-004 Release Plan, BRAND-001 Visual Identity, SPR-001 Sprint 01 |
| **Created** | December 10, 2026 |
| **Last Updated** | December 10, 2026 |

---

# 🎯 Sprint Overview

| Property | Value |
|----------|-------|
| **Sprint Number** | Sprint 02 |
| **Sprint Name** | About Experience (`EP-004`) |
| **Target Release** | `v0.4.0-alpha` |
| **Branch** | `feature/sprint-02-about` |
| **Status** | In Progress |
| **Start Date** | December 10, 2026 |
| **Target End Date** | December 20, 2026 |

---

# 🏁 Sprint Goal

Deliver a cohesive, responsive, and high-impact **About Experience** (`/about`) that communicates **José Carlos Joaquín Vázquez's** engineering identity, background under **BridgeByte Technologies**, technical expertise, career timeline, education, and certifications while maintaining 100% alignment with the **NOVA Design System (`BRAND-001`)** and **Angular 21 SSG** static prerendering.

---

# 📋 Sprint Scope (`EP-004`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-013** | EP-004 | As a visitor or recruiter, I want to read a clear professional biography and engineering philosophy so that I understand who José Carlos is and the value behind BridgeByte Technologies. | High | Pending |
| **US-014** | EP-004 | As a visitor, I want to explore a structured career and project timeline so that I can follow his professional progression and key milestones. | High | Pending |
| **US-015** | EP-004 | As a recruiter or client, I want to review core technical skills, engineering domains, and tooling stack so that I can evaluate technical fit quickly. | High | Pending |
| **US-016** | EP-004 | As a visitor, I want to inspect academic education and verified certifications so that I can validate formal qualifications. | Medium | Pending |
| **US-017** | EP-004 | As a user on any device or theme mode, I want `/about` to render seamlessly in Light and Dark themes and prerender cleanly via Angular SSG (`ng build`). | High | Pending |

## Out of Scope

- Interactive downloadable PDF resume generation (covered in `EP-008 Resume Experience`).
- Full project case study filtering (covered in `EP-005 Portfolio Experience`).
- Contact form submission logic (covered in `EP-009 Contact Experience`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-02-01** | US-013 | Define typed domain models/interfaces (`AboutProfile`, `ExperienceItem`, `EducationItem`, `CertificationItem`, `SkillGroup`) in `src/app/features/about/models/` or `core/models/`. | Architecture | Pending |
| **TSK-02-02** | US-013 | Create structured, maintainable content data source (`about.data.ts`) separating copy/data from presentation components. | Data / Content | Pending |
| **TSK-02-03** | US-013 | Build **About Hero & Bio Section** featuring positioning headline, engineering narrative, BridgeByte Technologies context, and profile card. | UI / Feature | Pending |
| **TSK-02-04** | US-015 | Build **Core Engineering Pillars & Tech Stack Matrix** organized by domains (Frontend, Backend/Architecture, DevOps/Standards) using NOVA theme tokens. | UI / Feature | Pending |
| **TSK-02-05** | US-014 | Build **Professional Trajectory / Experience Timeline** with responsive vertical layout, role badges, dates, and impact highlights. | UI / Feature | Pending |
| **TSK-02-06** | US-016 | Build **Education & Certifications Grid** with credential metadata, issuing institutions, and clean Light/Dark card contrast. | UI / Feature | Pending |
| **TSK-02-07** | US-013 | Add **Closing Call-to-Action (CTA)** linking naturally to `/portfolio`, `/resume`, and `/contact`. | UX / Navigation | Pending |
| **TSK-02-08** | US-017 | Configure route SEO metadata (`Title` & `Meta` description) and verify static prerendering (`npm run build`) with zero SSR/SSG browser-API errors. | SSG / SEO | Pending |
| **TSK-02-09** | All | Update documentation index (`docs/README.md`) and `PRD-003` upon completion before merging `feature/sprint-02-about` into `develop`. | Documentation | Pending |

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for section headers and display titles; `Inter` for narrative paragraphs, metadata, and timeline descriptions.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` tokens, ensuring WCAG AA contrast in both Light and `.dark` themes.
- **Component Structure (`src/app/features/about/`):**
  - Keep `AboutComponent` modular by splitting complex sections into focused standalone subcomponents (`about-hero`, `about-timeline`, `about-skills`, `about-credentials`) if template length grows.
  - Use Angular Signals (`signal`, `computed`) for any interactive filtering or state, avoiding direct `window`/`document` access during SSG prerendering.

---

# ✅ Definition of Done (DoD)

- [ ] All user stories (`US-013` – `US-017`) and tasks (`TSK-02-01` – `TSK-02-09`) are completed.
- [ ] `/about` route renders cleanly across mobile, tablet, and desktop viewports in both Light and Dark modes.
- [ ] `npm run build` completes with zero errors and prerenders `/about` into `dist/`.
- [ ] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [ ] Documentation (`SPR-002`, `PRD-003`, `docs/README.md`) is updated prior to merging `feature/sprint-02-about` into `develop` and tagging `v0.4.0-alpha`.

---

# 📊 Sprint Review & Retrospective *(To be completed at Sprint Closure)*

## Sprint Review Summary

- *Pending Sprint 02 completion.*

## Retrospective

- **What went well:** *Pending*
- **What could be improved:** *Pending*
- **Action items for Sprint 03:** *Pending*

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 10, 2026 | Initial Sprint 02 plan created for EP-004 About Experience (`v0.4.0-alpha`). | José Carlos |

---

# 🌟 Closing Statement

> *"Great engineering portfolios don't just list technologies—they tell a clear story of discipline, growth, and problem-solving."*
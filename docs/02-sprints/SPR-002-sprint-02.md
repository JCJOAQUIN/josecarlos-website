# 🏃 Sprint 02 — About Experience

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-002 |
| **Document** | Sprint 02 |
| **Version** | 1.1 |
| **Status** | Completed (Pending Merge to `develop`) |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | GOV-002 Master Document, PRD-002 Product Roadmap, PRD-003 Product Backlog, PRD-004 Release Plan, BRAND-001 Visual Identity, SPR-001 Sprint 01, STD-004 Git Standard, STD-007 Coding Standard |
| **Created** | December 10, 2026 |
| **Last Updated** | December 14, 2026 |

---

# 🎯 Sprint Overview

| Property | Value |
|----------|-------|
| **Sprint Number** | Sprint 02 |
| **Sprint Name** | About Experience (`EP-004`) |
| **Target Release** | `v0.4.0-alpha` |
| **Branch** | `feature/sprint-02-about` |
| **Status** | Completed (Pending Merge to `develop`) |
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
| **US-013** | EP-004 | As a visitor or recruiter, I want to read a clear professional biography and engineering philosophy so that I understand who José Carlos is and the value behind BridgeByte Technologies. | High | Completed |
| **US-014** | EP-004 | As a visitor, I want to explore a structured career and project timeline so that I can follow his professional progression and key milestones. | High | Completed |
| **US-015** | EP-004 | As a recruiter or client, I want to review core technical skills, engineering domains, and tooling stack so that I can evaluate technical fit quickly. | High | Completed |
| **US-016** | EP-004 | As a visitor, I want to inspect academic education and verified certifications so that I can validate formal qualifications. | Medium | Completed |
| **US-017** | EP-004 | As a user on any device or theme mode, I want `/about` to render seamlessly in Light and Dark themes and prerender cleanly via Angular SSG (`ng build`). | High | Completed |

## Out of Scope

- Interactive downloadable PDF resume generation (covered in `EP-008 Resume Experience`).
- Full project case study filtering (covered in `EP-005 Portfolio Experience`).
- Contact form submission logic (covered in `EP-009 Contact Experience`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-02-01** | US-013 | Define typed domain models/interfaces (`AboutHeroContent`, `TimelineEntry`, `EngineeringPrinciple`, `AboutCtaContent`) in `src/app/features/about/models/about.model.ts`. | Architecture | Completed |
| **TSK-02-02** | US-013 | Create structured, maintainable content data source (`about.data.ts`) populated with verified CV experience, education, certifications, and stack. | Data / Content | Completed |
| **TSK-02-03** | US-013 | Build **About Hero & Bio Section** (`about-hero`) featuring positioning headline, engineering narrative, availability, and focus areas. | UI / Feature | Completed |
| **TSK-02-04** | US-015 | Build **Engineering Principles & Stack Matrix** (`about-principles` and timeline stack badges) using NOVA theme tokens. | UI / Feature | Completed |
| **TSK-02-05** | US-014 | Build **Professional Trajectory / Experience Timeline** (`about-timeline`) with responsive vertical layout, aligned nodes, category filters, and impact highlights. | UI / Feature | Completed |
| **TSK-02-06** | US-016 | Integrate academic education (ITSJC), ELASH II B1 English, and verified technical certifications into the timeline/credentials flow with Light/Dark contrast. | UI / Feature | Completed |
| **TSK-02-07** | US-013 | Add **Closing Call-to-Action (CTA)** (`about-cta`) linking naturally to `/portfolio` and `/contact`. | UX / Navigation | Completed |
| **TSK-02-08** | US-017 | Configure route SEO metadata (`Title`, `Meta` description, and Open Graph tags) and verify static prerendering (`npm run build`) with 2 static routes prerendered. | SSG / SEO | Completed |
| **TSK-02-09** | All | Update `SPR-002` (and `docs/README.md` / `PRD-003` as applicable) upon completion before merging `feature/sprint-02-about` into `develop`. | Documentation | Completed |

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for section headers and display titles; `Inter` for narrative paragraphs, metadata, and timeline descriptions.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` tokens, ensuring WCAG AA contrast in both Light and `.dark` themes.
- **Component Structure (`src/app/features/about/`):**
  - Modular standalone structure with `about-page` orchestrating `about-hero`, `about-timeline`, `about-principles`, and `about-cta`, backed by `about.data.ts` and `about.model.ts`.
  - Uses Angular Signals for reactive filtering and `afterNextRender` for SSR/SSG-safe Flowbite initialization.

---

# ✅ Definition of Done (DoD)

- [x] All user stories (`US-013` – `US-017`) and implementation/SSG tasks (`TSK-02-01` – `TSK-02-08`) are completed.
- [x] `/about` route renders cleanly across viewports in both Light and Dark modes with aligned vertical timeline nodes.
- [x] `npm run build` completes with zero errors and prerenders static routes into `dist/josecarlos-website`.
- [x] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [x] Documentation (`SPR-002`, `PRD-003`, `docs/README.md`) is finalized prior to merging `feature/sprint-02-about` into `develop` and tagging `v0.4.0-alpha`.

---

# 📊 Sprint Review & Retrospective *(To be completed at Sprint Closure)*

## Sprint Review Summary

- Completed the modular `/about` page (`EP-004`) with verified CV data (Freelance, Tesis IT & Automation, Fortia Technology, Pantiger, PCSystems, ITSJC, ELASH II B1 English, and technical certifications), Light/Dark NOVA tokens, SEO/Open Graph meta tags, and successful SSG prerendering via `npm run build`.

## Retrospective

- **What went well:** Modular component breakdown, accurate CV data integration, responsive timeline alignment, and clean Light/Dark theme support.
- **What could be improved:** Avoid carrying placeholder or incomplete copy into initial drafts when source CV details are available, and clean up minor empty CSS/SCSS selector warnings during build checks.
- **Action items for Sprint 03:** Carry forward SSR/SSG-safe patterns, `Meta`/`Title` SEO setup per route, and strict `STD-004` / `STD-007` discipline into the next sprint.

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 10, 2026 | Initial Sprint 02 plan created for EP-004 About Experience (`v0.4.0-alpha`). | José Carlos |
| 1.1 | December 14, 2026 | Marked `US-013`–`US-017` and `TSK-02-01`–`TSK-02-08` as completed after CV data integration, SEO tags, and SSG build verification. | José Carlos |

---

# 🌟 Closing Statement

> *"Great engineering portfolios don't just list technologies—they tell a clear story of discipline, growth, and problem-solving."*
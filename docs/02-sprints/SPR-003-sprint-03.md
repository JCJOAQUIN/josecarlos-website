# 🏃 Sprint 03 — Portfolio Experience

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-003 |
| **Document** | Sprint 03 |
| **Version** | 1.2 |
| **Status** | Completed |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | GOV-002 Master Document, PRD-002 Product Roadmap, PRD-003 Product Backlog, PRD-004 Release Plan, BRAND-001 Visual Identity, SPR-002 Sprint 02, STD-004 Git Standard, STD-007 Coding Standard |
| **Created** | December 15, 2026 |
| **Last Updated** | December 15, 2026 |

---

# 🎯 Sprint Overview

| Property | Value |
|----------|-------|
| **Sprint Number** | Sprint 03 |
| **Sprint Name** | Portfolio Experience (`EP-005`) |
| **Target Release** | `v0.5.0-beta` |
| **Branch** | `feature/sprint-03-portfolio` |
| **Status** | Completed |
| **Start Date** | December 15, 2026 |
| **Target End Date** | December 15, 2026 |

---

# 🏁 Sprint Goal

Deliver a structured, searchable, and filterable **Portfolio Experience** (`/portfolio`) showcasing **José Carlos Joaquín Vázquez's** real-world software engineering projects—including **Project NOVA (`jcjoaquin`)**, **RentFlow**, **Automated Python & SQL Server ETL Pipeline**, **Fortia RRHH Software**, **ControlEmpleados**, **Pantiger MVC Migration**, and **Mobile Attendance System**—with architectural highlights, category filtering, keyword search, and detailed project views aligned with **BRAND-001** and **Angular 21 SSG**.

---

# 📋 Sprint Scope (`EP-005`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-023** | EP-005 | As a recruiter or client, I want to browse a curated gallery of real software projects with clear problem-solution context and tech stack badges so that I can evaluate practical engineering capabilities. | High | ✅ Completed |
| **US-024** | EP-005 | As a visitor, I want to filter projects by engineering category (e.g., Full Stack & Web, Backend & Enterprise, Data & ETL, Mobile) so that I can focus on relevant experience. | High | ✅ Completed |
| **US-025** | EP-005 | As a visitor, I want to search projects by keyword, technology, or domain so that I can quickly locate specific implementations. | Medium | ✅ Completed |
| **US-026** | EP-005 | As a recruiter or technical lead, I want to inspect detailed project case studies (architecture, key contributions, outcomes, and repository/reference links) so that I can understand engineering depth. | High | ✅ Completed |
| **US-027** | EP-005 | As a user on any device or theme mode, I want `/portfolio` to render seamlessly in Light and Dark themes, expose route SEO/Open Graph metadata, and prerender cleanly via Angular SSG (`npm run build`). | High | ✅ Completed |

## Out of Scope

- Live backend CMS or database-driven project administration (static typed dataset in `portfolio.data.ts` for SSG performance).
- Technical blog markdown rendering engine (covered in `EP-006 Technical Blog`).
- Downloadable PDF resume generator (covered in `EP-008 Resume Experience`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-03-01** | US-023 | Define typed domain models (`PortfolioProject`, `ProjectCategory`, `ProjectMetric`, `PortfolioHeroContent`, `PortfolioCtaContent`) in `src/app/features/portfolio/models/portfolio.model.ts`. | Architecture | ✅ Completed |
| **TSK-03-02** | US-023 | Create curated, honest project dataset (`portfolio.data.ts`) reflecting verified personal, freelance, thesis/residency, and enterprise engineering work with anonymized end-client details. | Data / Content | ✅ Completed |
| **TSK-03-03** | US-023 | Build **Portfolio Hero Section** (`portfolio-hero`) introducing engineering focus, project metrics, and BridgeByte Technologies / personal brand positioning. | UI / Feature | ✅ Completed |
| **TSK-03-04** | US-024, US-025 | Build **Interactive Filter & Search Bar** (`portfolio-filters`) powered by Angular Signals (`computed`) for instant category filtering and keyword search. | UI / State | ✅ Completed |
| **TSK-03-05** | US-023 | Build **Project Gallery & Card Grid** (`portfolio-grid`) displaying category, status, role, summary, tech stack badges, and visibility indicators. | UI / Feature | ✅ Completed |
| **TSK-03-06** | US-026 | Build **Project Detail View / Modal Drawer** (`portfolio-detail-modal`) presenting problem context, solution, architecture highlights, outcomes, confidentiality notes, and links. | UI / UX | ✅ Completed |
| **TSK-03-07** | US-023 | Add **Closing Call-to-Action (CTA)** (`portfolio-cta`) connecting naturally to `/services` and `/contact`. | UX / Navigation | ✅ Completed |
| **TSK-03-08** | US-027 | Configure route SEO metadata (`Title`, `Meta` description, Open Graph tags) and verify static prerendering (`npm run build`) with zero SSR/SSG browser-API errors. | SSG / SEO | ✅ Completed |
| **TSK-03-09** | All | Update `SPR-003`, `PRD-003`, and `docs/README.md` upon completion before merging `feature/sprint-03-portfolio` into `develop`. | Documentation | ✅ Completed |
---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for page/section headers and card titles; `Inter` for project summaries, architectural notes, and metadata.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` semantic tokens (`bg-nova-background`, `bg-nova-surface`, `bg-nova-card`, `border-nova-border`, `text-nova-title`, `text-nova-text`, `text-nova-primary`, `text-nova-secondary`).
- **Component Structure (`src/app/features/portfolio/`):**
  - Modular standalone components under `pages/portfolio-page/` and `components/` (`portfolio-hero`, `portfolio-filters`, `portfolio-grid`, `portfolio-detail-modal`, `portfolio-cta`).
  - Reactive state managed with Angular Signals (`signal`, `computed`), keeping all DOM/Flowbite interactions SSR-safe inside `afterNextRender`.

---

# ✅ Definition of Done (DoD)

- [x] Core feature user stories (`US-023` – `US-027`) and implementation tasks (`TSK-03-01` – `TSK-03-08`) are implemented.
- [x] Category filters, search input, and project detail modal work across mobile, tablet, and desktop viewports in Light and Dark modes.
- [x] `npm run build` completes with zero errors and prerenders `/portfolio` into `dist/josecarlos-website`.
- [x] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [x] Documentation (`SPR-003`, `PRD-003`, `docs/README.md`) is finalized prior to merging `feature/sprint-03-portfolio` into `develop` and tagging `v0.5.0-beta`.

---

# 📊 Sprint Review & Retrospective

## Sprint Review Summary

- Delivered `/portfolio` featuring 7 real-world projects across Full Stack & Web, Backend & Enterprise, Data & ETL, and Mobile domains.
- Enforced enterprise confidentiality standards by attributing employer organizations (`Fortia Technology`, `TESIS IT & AUTOMATION`, `Pantiger`, `ITSJC`) while anonymizing end-client identities and linking public/sanitized GitHub repositories.
- Validated Signal-based filtering, keyword search, project detail modal, Light/Dark NOVA contrast, route SEO metadata, and static prerendering.

## Retrospective

- **What went well:** Modular standalone architecture, rapid Signal-based reactivity for filters and search, and rigorous verification of project attributions and confidentiality boundaries.
- **What could be improved:** Defer non-portfolio credential items (such as course certificates) cleanly to `EP-008` (`Resume Experience`) and `/about` refinements to preserve single-responsibility boundaries per sprint.
- **Action items for Sprint 04:** Maintain the same Documentation First workflow and clean commit discipline for `EP-006 Technical Blog` (`v0.6.0-beta`).

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 15, 2026 | Initial Sprint 03 plan created for EP-005 Portfolio Experience (`v0.5.0-beta`). | José Carlos |
| 1.1 | December 15, 2026 | Updated `US-023`–`US-027` and `TSK-03-01`–`TSK-03-08` status to Completed after implementing `/portfolio`. | José Carlos |
| 1.2 | December 15, 2026 | Marked `TSK-03-09`, Sprint status, and Definition of Done as Completed; added Sprint Review & Retrospective prior to merging into `develop`. | José Carlos |

---

# 🌟 Closing Statement

> *"Real engineering credibility comes from well-architected solutions, transparent trade-offs, and measurable results."*
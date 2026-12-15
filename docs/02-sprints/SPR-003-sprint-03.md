# 🏃 Sprint 03 — Portfolio Experience

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-003 |
| **Document** | Sprint 03 |
| **Version** | 1.0 |
| **Status** | Active |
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
| **Status** | In Progress |
| **Start Date** | December 15, 2026 |
| **Target End Date** | December 28, 2026 |

---

# 🏁 Sprint Goal

Deliver a structured, searchable, and filterable **Portfolio Experience** (`/portfolio`) showcasing **José Carlos Joaquín Vázquez's** real-world software engineering projects—including **Project NOVA (`jcjoaquin`)**, **RentFlow**, **Automated Python & SQL Server ETL Pipeline**, **Enterprise HR/Payroll & Legacy MVC Migrations**, and **Mobile Attendance System**—with architectural highlights, category filtering, keyword search, and detailed project views aligned with **BRAND-001** and **Angular 21 SSG**.

---

# 📋 Sprint Scope (`EP-005`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-023** | EP-005 | As a recruiter or client, I want to browse a curated gallery of real software projects with clear problem-solution context and tech stack badges so that I can evaluate practical engineering capabilities. | High | Pending |
| **US-024** | EP-005 | As a visitor, I want to filter projects by engineering category (e.g., Full Stack, Backend & APIs, Data & ETL, Mobile/Enterprise) so that I can focus on relevant experience. | High | Pending |
| **US-025** | EP-005 | As a visitor, I want to search projects by keyword, technology, or domain so that I can quickly locate specific implementations. | Medium | Pending |
| **US-026** | EP-005 | As a recruiter or technical lead, I want to inspect detailed project case studies (architecture, key contributions, outcomes, and repository/demo links) so that I can understand engineering depth. | High | Pending |
| **US-027** | EP-005 | As a user on any device or theme mode, I want `/portfolio` to render seamlessly in Light and Dark themes, expose route SEO/Open Graph metadata, and prerender cleanly via Angular SSG (`npm run build`). | High | Pending |

## Out of Scope

- Live backend CMS or database-driven project administration (static typed dataset in `portfolio.data.ts` for SSG performance).
- Technical blog markdown rendering engine (covered in `EP-006 Technical Blog`).
- Downloadable PDF resume generator (covered in `EP-008 Resume Experience`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-03-01** | US-023 | Define typed domain models (`PortfolioProject`, `ProjectCategory`, `ProjectMetric`, `PortfolioHeroContent`) in `src/app/features/portfolio/models/portfolio.model.ts`. | Architecture | Pending |
| **TSK-03-02** | US-023 | Create curated, honest project dataset (`portfolio.data.ts`) reflecting verified personal, thesis, freelance, and enterprise engineering work without inflated claims. | Data / Content | Pending |
| **TSK-03-03** | US-023 | Build **Portfolio Hero Section** (`portfolio-hero`) introducing engineering focus, project metrics, and BridgeByte Technologies / personal brand positioning. | UI / Feature | Pending |
| **TSK-03-04** | US-024, US-025 | Build **Interactive Filter & Search Bar** (`portfolio-filters`) powered by Angular Signals (`computed`) for instant category filtering and keyword search. | UI / State | Pending |
| **TSK-03-05** | US-023 | Build **Project Gallery & Card Grid** (`portfolio-grid` / `portfolio-card`) displaying role, category badge, architecture summary, tech stack pills, and Light/Dark NOVA contrast. | UI / Feature | Pending |
| **TSK-03-06** | US-026 | Build **Project Detail View / Modal Drawer** (`portfolio-detail-modal`) presenting problem context, architecture decisions, concrete deliverables, and repository/live links. | UI / UX | Pending |
| **TSK-03-07** | US-023 | Add **Closing Call-to-Action (CTA)** (`portfolio-cta`) connecting naturally to `/services` and `/contact`. | UX / Navigation | Pending |
| **TSK-03-08** | US-027 | Configure route SEO metadata (`Title`, `Meta` description, Open Graph tags) and verify static prerendering (`npm run build`) with zero SSR/SSG browser-API errors. | SSG / SEO | Pending |
| **TSK-03-09** | All | Update `SPR-003`, `PRD-003`, and `docs/README.md` upon completion before merging `feature/sprint-03-portfolio` into `develop`. | Documentation | Pending |

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for page/section headers and card titles; `Inter` for project summaries, architectural notes, and metadata.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` semantic tokens (`bg-nova-background`, `bg-nova-surface`, `bg-nova-card`, `border-nova-border`, `text-nova-title`, `text-nova-text`, `text-nova-primary`, `text-nova-secondary`).
- **Component Structure (`src/app/features/portfolio/`):**
  - Modular standalone components under `pages/portfolio-page/` and `components/` (`portfolio-hero`, `portfolio-filters`, `portfolio-grid`, `portfolio-detail-modal`, `portfolio-cta`).
  - Reactive state managed with Angular Signals (`signal`, `computed`), keeping all DOM/Flowbite interactions SSR-safe inside `afterNextRender`.

---

# ✅ Definition of Done (DoD)

- [ ] All user stories (`US-023` – `US-027`) and tasks (`TSK-03-01` – `TSK-03-09`) are completed.
- [ ] Category filters, search input, and project detail modal work smoothly across mobile, tablet, and desktop viewports in Light and Dark modes.
- [ ] `npm run build` completes with zero errors and prerenders `/portfolio` into `dist/josecarlos-website`.
- [ ] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [ ] Documentation (`SPR-003`, `PRD-003`, `docs/README.md`) is updated prior to merging `feature/sprint-03-portfolio` into `develop` and tagging `v0.5.0-beta`.

---

# 📊 Sprint Review & Retrospective *(To be completed at Sprint Closure)*

## Sprint Review Summary

- *Pending Sprint 03 completion.*

## Retrospective

- **What went well:** *Pending*
- **What could be improved:** *Pending*
- **Action items for Sprint 04:** *Pending*

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 15, 2026 | Initial Sprint 03 plan created for EP-005 Portfolio Experience (`v0.5.0-beta`). | José Carlos |

---

# 🌟 Closing Statement

> *"Real engineering credibility comes from well-architected solutions, transparent trade-offs, and measurable results."*
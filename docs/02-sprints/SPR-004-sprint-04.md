# 🏃 Sprint 04 — Technical Blog

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-004 |
| **Document** | Sprint 04 |
| **Version** | 1.0 |
| **Status** | Active |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | GOV-002 Master Document, PRD-002 Product Roadmap, PRD-003 Product Backlog, PRD-004 Release Plan, BRAND-001 Visual Identity, SPR-003 Sprint 03, STD-004 Git Standard, STD-007 Coding Standard |
| **Created** | December 15, 2026 |
| **Last Updated** | December 15, 2026 |

---

# 🎯 Sprint Overview

| Property | Value |
|----------|-------|
| **Sprint Number** | Sprint 04 |
| **Sprint Name** | Technical Blog (`EP-006`) |
| **Target Release** | `v0.6.0-beta` |
| **Branch** | `feature/sprint-04-blog` |
| **Status** | In Progress |
| **Start Date** | December 15, 2026 |
| **Target End Date** | December 29, 2026 |

---

# 🏁 Sprint Goal

Deliver a clean, readable, filterable, and SEO-friendly **Technical Blog** (`/blog` and article detail views) showcasing **José Carlos Joaquín Vázquez's** engineering notes and practical guides across **.NET / C#**, **SQL Server**, **Python ETL pipelines**, and **Angular / SSG / BBEF**—aligned with **BRAND-001** and **Angular 21 SSG**.

---

# 📋 Sprint Scope (`EP-006`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-028** | EP-006 | As a technical reader, recruiter, or fellow developer, I want to browse a curated list of technical articles with clear summaries, reading time, publication date, and tags so that I can evaluate practical engineering insights. | High | 🔄 In Progress |
| **US-029** | EP-006 | As a visitor, I want to filter articles by topic/category and search by keyword or tag so that I can quickly find relevant technical guides. | High | ⏳ Planned |
| **US-030** | EP-006 | As a reader, I want to open and read a full technical article with structured sections, code/architecture notes, and navigation back to `/blog` so that I can study the topic comfortably. | High | ⏳ Planned |
| **US-031** | EP-006 | As a user on any device or theme mode, I want `/blog` and article routes to render cleanly in Light and Dark themes, expose route SEO/Open Graph metadata, and prerender via Angular SSG (`npm run build`). | High | ⏳ Planned |

## Out of Scope

- External headless CMS, database backend, or live comment moderation system in `v0.6.0-beta`.
- Services & Contact experience (`EP-007` — `v0.7.0-beta`).
- Resume / CV download and course certificates integration (`EP-008` — `v0.8.0-beta`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-04-01** | US-028 | Define typed blog domain models (`BlogPost`, `BlogCategory`, `BlogCategoryOption`, `BlogHeroContent`, `BlogCtaContent`) in `src/app/features/blog/models/blog.model.ts`. | Architecture | 🔄 In Progress |
| **TSK-04-02** | US-028 | Create initial curated technical articles dataset (`blog.data.ts`) with authentic engineering topics (.NET/SQL Server, Python ETL, Angular 21 SSG & BBEF). | Data / Content | ⏳ Planned |
| **TSK-04-03** | US-028 | Build **Blog Hero Section** (`blog-hero`) introducing the technical writing focus and key article metrics. | UI / Feature | ⏳ Planned |
| **TSK-04-04** | US-029 | Build **Topic Filter & Search Bar** (`blog-filters`) powered by Angular Signals (`computed`) for category filtering, tag/keyword search, and reset support. | UI / State | ⏳ Planned |
| **TSK-04-05** | US-028, US-030 | Build **Article List / Card Grid** (`blog-grid`) and **Article Reader / Detail View** (`blog-article-detail` or dedicated route/view) with clean typography and code readability. | UI / Feature | ⏳ Planned |
| **TSK-04-06** | US-030 | Add **Blog Closing CTA** (`blog-cta`) guiding readers to `/portfolio` and `/contact`. | UX / Navigation | ⏳ Planned |
| **TSK-04-07** | US-031 | Configure route SEO metadata (`Title`, `Meta` description, Open Graph tags) and verify static prerendering (`npm run build`) with zero SSR/SSG errors. | SSG / SEO | ⏳ Planned |
| **TSK-04-08** | All | Update `SPR-004`, `PRD-003`, and `docs/README.md` upon completion before merging `feature/sprint-04-blog` into `develop`. | Documentation | ⏳ Planned |

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for article titles and section headings; `Inter` for body prose, technical explanations, and metadata.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` semantic tokens (`bg-nova-background`, `bg-nova-surface`, `bg-nova-card`, `border-nova-border`, `text-nova-title`, `text-nova-text`, `text-nova-primary`, `text-nova-secondary`).
- **Component Structure (`src/app/features/blog/`):**
  - Modular standalone components under `pages/` and `components/`, using Angular Signals (`signal`, `computed`) and keeping any DOM/Flowbite initialization SSR-safe via `afterNextRender`.

---

# ✅ Definition of Done (DoD)

- [ ] Core feature user stories (`US-028` – `US-031`) and implementation tasks (`TSK-04-01` – `TSK-04-07`) are implemented.
- [ ] Category filters, search input, and article reading view work across mobile, tablet, and desktop viewports in Light and Dark modes.
- [ ] `npm run build` completes with zero errors and prerenders blog routes cleanly into `dist/josecarlos-website`.
- [ ] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [ ] Documentation (`SPR-004`, `PRD-003`, `docs/README.md`) is updated prior to merging `feature/sprint-04-blog` into `develop` and tagging `v0.6.0-beta`.

---

# 📊 Sprint Review & Retrospective *(To be completed at Sprint Closure)*

## Sprint Review Summary

- *Pending Sprint 04 closure.*

## Retrospective

- **What went well:** *Pending*
- **What could be improved:** *Pending*
- **Action items for Sprint 05:** *Pending*

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 15, 2026 | Initial Sprint 04 plan created for EP-006 Technical Blog (`v0.6.0-beta`). | José Carlos |

---

# 🌟 Closing Statement

> *"Sharing clear engineering notes turns everyday problem-solving into lasting collective knowledge."*
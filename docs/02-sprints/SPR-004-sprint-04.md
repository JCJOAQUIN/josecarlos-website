# 🏃 Sprint 04 — Technical Blog

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-004 |
| **Document** | Sprint 04 |
| **Version** | 1.1 |
| **Status** | Completed |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | GOV-002 Master Document, PRD-002 Product Roadmap, PRD-003 Product Backlog, PRD-004 Release Plan, BRAND-001 Visual Identity, SPR-003 Sprint 03, STD-004 Git Standard, STD-007 Coding Standard |
| **Created** | December 15, 2026 |
| **Last Updated** | December 16, 2026 |

---

# 🎯 Sprint Overview

| Property | Value |
|----------|-------|
| **Sprint Number** | Sprint 04 |
| **Sprint Name** | Technical Blog (`EP-006`) |
| **Target Release** | `v0.6.0-beta` |
| **Branch** | `feature/sprint-04-blog` |
| **Status** | Completed |
| **Start Date** | December 15, 2026 |
| **Target End Date** | December 16, 2026 |

---

# 🏁 Sprint Goal

Deliver a clean, readable, filterable, and SEO-friendly **Technical Blog** (`/blog` and article reader experience) showcasing **José Carlos Joaquín Vázquez's** engineering notes and practical guides across **.NET / C#**, **SQL Server**, **Python ETL pipelines**, and **Angular / SSG / BBEF**—aligned with **BRAND-001** and **Angular 21 SSG**.

---

# 📋 Sprint Scope (`EP-006`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-028** | EP-006 | As a technical reader, recruiter, or fellow developer, I want to browse a curated list of technical articles with clear summaries, reading time, publication date, and tags so that I can evaluate practical engineering insights. | High | ✅ Completed |
| **US-029** | EP-006 | As a visitor, I want to filter articles by topic/category and search by keyword or tag so that I can quickly find relevant technical guides. | High | ✅ Completed |
| **US-030** | EP-006 | As a reader, I want to open and read a full technical article with structured sections, code/architecture notes, and navigation back to `/blog` so that I can study the topic comfortably. | High | ✅ Completed |
| **US-031** | EP-006 | As a user on any device or theme mode, I want `/blog` and article routes to render cleanly in Light and Dark themes, expose route SEO/Open Graph metadata, and prerender via Angular SSG (`npm run build`). | High | ✅ Completed |

## Out of Scope

- External headless CMS, database backend, or live comment moderation system in `v0.6.0-beta`.
- Services & Contact experience (`EP-007` — `v0.7.0-beta`).
- Resume / CV download and course certificates integration (`EP-008` — `v0.8.0-beta`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-04-01** | US-028 | Define typed blog domain models (`BlogPost`, `BlogCategory`, `BlogCategoryOption`, `BlogHeroContent`, `BlogCtaContent`) in `src/app/features/blog/models/blog.model.ts`. | Architecture | ✅ Completed |
| **TSK-04-02** | US-028 | Create initial curated technical articles dataset (`blog.data.ts`) with authentic engineering topics (.NET/SQL Server, Python ETL, Angular 21 SSG & BBEF). | Data / Content | ✅ Completed |
| **TSK-04-03** | US-028 | Build **Blog Hero Section** (`blog-hero`) introducing the technical writing focus and key article metrics. | UI / Feature | ✅ Completed |
| **TSK-04-04** | US-029 | Build **Topic Filter & Search Bar** (`blog-filters`) powered by Angular Signals (`computed`) for category filtering, tag/keyword search, and reset support. | UI / State | ✅ Completed |
| **TSK-04-05** | US-028, US-030 | Build **Article List / Card Grid** (`blog-grid`) and **Article Reader Modal** (`blog-article-modal`) with key takeaways, structured sections, and code blocks. | UI / Feature | ✅ Completed |
| **TSK-04-06** | US-030 | Add **Blog Closing CTA** (`blog-cta`) guiding readers to `/portfolio` and `/contact`. | UX / Navigation | ✅ Completed |
| **TSK-04-07** | US-031 | Configure route SEO metadata (`Title`, `Meta` description, Open Graph tags) and verify build/prerendering (`npm run build`) with `afterNextRender` Flowbite initialization. | SSG / SEO | ✅ Completed |
| **TSK-04-08** | All | Update `SPR-004`, `PRD-003`, and `docs/README.md` upon completion before merging `feature/sprint-04-blog` into `develop` and tagging `v0.6.0-beta`. | Documentation | ✅ Completed |

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for article titles and section headings; `Inter` for body prose, technical explanations, and metadata.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` semantic tokens (`bg-nova-background`, `bg-nova-surface`, `bg-nova-card`, `border-nova-border`, `text-nova-title`, `text-nova-text`, `text-nova-primary`, `text-nova-secondary`).
- **Component Structure (`src/app/features/blog/`):**
  - Modular standalone components under `pages/blog-page/` and `components/` (`blog-hero`, `blog-filters`, `blog-grid`, `blog-article-modal`, `blog-cta`), using Angular Signals (`signal`, `computed`) and keeping Flowbite initialization SSR/SSG-safe via `afterNextRender`.

---

# ✅ Definition of Done (DoD)

- [x] Core feature user stories (`US-028` – `US-031`) and implementation tasks (`TSK-04-01` – `TSK-04-07`) are implemented.
- [x] Category filters, search input, and article reader modal work across mobile, tablet, and desktop viewports in Light and Dark modes.
- [x] `npm run build` completes cleanly for browser and server bundles and generates `dist/josecarlos-website`.
- [x] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [x] Documentation (`SPR-004`, `PRD-003`, `docs/README.md`) is finalized prior to merging `feature/sprint-04-blog` into `develop` and tagging `v0.6.0-beta`.

---

# 📊 Sprint Review & Retrospective

## Sprint Review Summary

- Delivered the modular Technical Blog feature (`blog.model.ts`, `blog.data.ts`, `blog-hero`, `blog-filters`, `blog-grid`, `blog-article-modal`, `blog-cta`, and `blog-page`) with 4 technical articles across .NET/SQL Server, Python ETL, Angular 21 SSG, and BBEF.
- Implemented Signal-based category filtering, keyword/tag search, and a full-article reader view with key takeaways and code snippets.
- Configured route `Title` and Open Graph `Meta` tags and verified `npm run build` with `afterNextRender` Flowbite initialization.

## Retrospective

- **What went well:** Clean component separation, fast Signal-driven filtering, and structured article content ready for static prerendering without runtime markdown parser issues.
- **What could be improved:** Audit the CSS empty sub-selector warning (`() -> Empty sub-selector`) and verify static prerendered routes in `angular.json` / `app.routes.ts`.
- **Action items for Sprint 05:** Clean up the CSS selector warning and follow the same Documentation First workflow for `EP-007 Services` (`v0.7.0-beta`).

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 15, 2026 | Initial Sprint 04 plan created for EP-006 Technical Blog (`v0.6.0-beta`). | José Carlos |
| 1.1 | December 16, 2026 | Marked `US-028`–`US-031`, `TSK-04-01`–`TSK-04-08`, Definition of Done, and Sprint 04 status as Completed; added Sprint Review & Retrospective. | José Carlos |

---

# 🌟 Closing Statement

> *"Sharing clear engineering notes turns everyday problem-solving into lasting collective knowledge."*
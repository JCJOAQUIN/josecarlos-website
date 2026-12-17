# 🏃 Sprint 05 — Services

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-005 |
| **Document** | Sprint 05 |
| **Version** | 1.1 |
| **Status** | Completed |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | GOV-002 Master Document, PRD-002 Product Roadmap, PRD-003 Product Backlog, PRD-004 Release Plan, BRAND-001 Visual Identity, SPR-004 Sprint 04, STD-004 Git Standard, STD-007 Coding Standard |
| **Created** | December 16, 2026 |
| **Last Updated** | December 17, 2026 |

---

# 🎯 Sprint Overview

| Property | Value |
|----------|-------|
| **Sprint Number** | Sprint 05 |
| **Sprint Name** | Services (`EP-007`) |
| **Target Release** | `v0.7.0-beta` |
| **Branch** | `feature/sprint-05-services` |
| **Status** | Completed |
| **Start Date** | December 16, 2026 |
| **Target End Date** | December 17, 2026 |

---

# 🏁 Sprint Goal

Deliver a clear, structured, and conversion-focused **Services Experience** (`/services`) presenting **José Carlos Joaquín Vázquez's** and **BridgeByte Technologies'** engineering capabilities—across **Software Development**, **System Architecture**, **Technical Consulting**, and **Digital Transformation & Automation**—with clear engagement models, process steps, SEO/Open Graph metadata, and Angular 21 SSG compatibility.

---

# 📋 Sprint Scope (`EP-007`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-032** | EP-007 | As a potential client, founder, or hiring manager, I want to explore structured engineering service offerings (Software Development, Architecture, Consulting, and Digital Transformation/ETL) with clear deliverables and tech stacks so that I can evaluate how we can collaborate. | High | ✅ Completed |
| **US-033** | EP-007 | As a prospective client, I want to understand the end-to-end working methodology (discovery, architecture/documentation, iterative delivery, and handover) so that I have confidence in execution quality and transparency. | High | ✅ Completed |
| **US-034** | EP-007 | As a visitor evaluating engagement options, I want to compare clear collaboration modalities (project-based, technical advisory, or dedicated engineering support) and navigate directly to `/contact` or `/portfolio`. | High | ✅ Completed |
| **US-035** | EP-007 | As a user on any device or theme mode, I want `/services` to render cleanly in Light and Dark themes, expose route SEO/Open Graph metadata, and prerender via Angular SSG (`npm run build`). | High | ✅ Completed |

## Out of Scope

- Live payment gateway, automated quote calculator backend, or CRM integration in `v0.7.0-beta`.
- Resume / CV download and course certificates page (`EP-008` — `v0.8.0-beta`).
- Interactive Contact Form and validation (`EP-009` — `v0.9.0-rc`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-05-01** | US-032 | Define typed services domain models (`ServiceOffering`, `ServiceEngagementModel`, `ServiceProcessStep`, `ServicesHeroContent`, `ServicesCtaContent`) in `src/app/features/services/models/services.model.ts`. | Architecture | ✅ Completed |
| **TSK-05-02** | US-032, US-033, US-034 | Create curated services dataset (`services.data.ts`) reflecting authentic capabilities (.NET/C#, Angular, SQL Server, Python ETL, legacy modernization, and BBEF engineering standards). | Data / Content | ✅ Completed |
| **TSK-05-03** | US-032 | Build **Services Hero Section** (`services-hero`) communicating engineering value proposition, domain focus, and key delivery metrics. | UI / Feature | ✅ Completed |
| **TSK-05-04** | US-032 | Build **Core Service Offerings Grid** (`services-grid`) with optional domain filtering, deliverables list, ideal use cases, and technology tags. | UI / Feature | ✅ Completed |
| **TSK-05-05** | US-033, US-034 | Build **Working Process & Engagement Models** (`services-process`) outlining the 4-step delivery workflow and flexible collaboration formats. | UI / Feature | ✅ Completed |
| **TSK-05-06** | US-034 | Add **Services Closing CTA** (`services-cta`) guiding visitors to `/contact` to start a conversation or `/portfolio` to review proven case studies. | UX / Navigation | ✅ Completed |
| **TSK-05-07** | US-035 | Assemble `services-page`, configure route SEO/Open Graph metadata (`Title`, `Meta`), verify `/services` routing, and validate `npm run build` SSG prerendering with `afterNextRender`. | SSG / SEO | ✅ Completed |
| **TSK-05-08** | All | Update `SPR-005`, `PRD-003`, and `docs/README.md` upon completion before merging `feature/sprint-05-services` into `develop` and tagging `v0.7.0-beta`. | Documentation | ✅ Completed |

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for section titles, service headings, and step numbers; `Inter` for descriptions, deliverable lists, and metadata.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` semantic tokens (`bg-nova-background`, `bg-nova-surface`, `bg-nova-card`, `border-nova-border`, `text-nova-title`, `text-nova-text`, `text-nova-primary`, `text-nova-secondary`).
- **Component Structure (`src/app/features/services/`):**
  - Modular standalone components (`ChangeDetectionStrategy.OnPush`) under `pages/services-page/` and `components/` (`services-hero`, `services-grid`, `services-process`, `services-cta`), keeping Flowbite initialization SSR/SSG-safe via `afterNextRender`.

---

# ✅ Definition of Done (DoD)

- [x] Core feature user stories (`US-032` – `US-035`) and implementation tasks (`TSK-05-01` – `TSK-05-07`) are implemented.
- [x] Service cards, process steps, engagement models, and navigation CTAs render cleanly across mobile, tablet, and desktop viewports in Light and Dark modes.
- [x] `npm run build` completes cleanly for browser and server bundles without SSR/SSG runtime errors.
- [x] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [x] Documentation (`SPR-005`, `PRD-003`, `docs/README.md`) is finalized prior to merging `feature/sprint-05-services` into `develop` and tagging `v0.7.0-beta`.

---

# 🔍 Sprint Review

- **Delivered:** Fully functional `/services` page presenting engineering services (Software Development, Architecture, Technical Consulting, and Digital Transformation/ETL) with reactive Signal filtering, 4-step working methodology, engagement models, and navigation CTAs to `/contact` and `/portfolio`.
- **Technical Validation:** Angular 21 SSG/SSR-safe implementation using `afterNextRender`, `Title`/`Meta` Open Graph configuration, `OnPush` change detection, and `BRAND-001` semantic tokens across Light and Dark modes.
- **Release Tag:** `v0.7.0-beta` on `develop` branch.

---

# 🔁 Sprint Retrospective

- **What went well:** Clean modular separation (`models/`, `data/`, `components/`, `pages/`) allowed fast, consistent delivery matching the Technical Blog (`EP-006`) architecture.
- **Next focus:** Proceed to `EP-008` (Resume & Credentials — `v0.8.0-beta`) to showcase professional experience, certifications, and downloadable CV.

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 16, 2026 | Initial Sprint 05 plan created for EP-007 Services (`v0.7.0-beta`). | José Carlos |
| 1.1 | December 17, 2026 | Completed SPR-005 tasks (TSK-05-01 to TSK-05-08), DoD, review, and retrospective for v0.7.0-beta release. | José Carlos |

---

# 🌟 Closing Statement

> *"Clear capabilities, disciplined architecture, and transparent execution turn technical expertise into measurable business value."*
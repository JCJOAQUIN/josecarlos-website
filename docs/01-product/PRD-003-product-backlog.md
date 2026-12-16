# 📋 Product Backlog

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | PRD-003 |
| **Document** | Product Backlog |
| **Version** | 1.5 |
| **Status** | Active |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | PRD-001 Product Vision, PRD-002 Product Roadmap, SPR-001 Sprint 01, SPR-002 Sprint 02, SPR-003 Sprint 03 |
| **Created** | July 2026 |
| **Last Updated** | December 15, 2026 |

---

# 📖 Purpose

The Product Backlog is the prioritized list of product work for Project NOVA.

It organizes the project into Epics, Features, User Stories, Acceptance Criteria, Technical Tasks, and Definition of Done, serving as the primary source for Sprint Planning and product development.

The Product Backlog is maintained throughout the product lifecycle. Items may be refined, reprioritized, added, or removed as the project evolves.

---

# 📚 Backlog Hierarchy

Project

↓

Epic

↓

Feature

↓

User Story

↓

Acceptance Criteria

↓

Technical Tasks

↓

Definition of Done

---

# 🏗️ Epic Overview

| Epic ID | Epic | Release | Status |
|----------|------|----------|--------|
| EP-001 | Project Foundation | v0.1.0-alpha | ✅ Completed |
| EP-002 | Platform Foundation | v0.2.0-alpha | ✅ Completed |
| EP-003 | Home Experience | v0.3.0-alpha | ✅ Completed |
| EP-004 | About | v0.4.0-alpha | ✅ Completed |
| EP-005 | Portfolio | v0.5.0-beta | 🔄 In Progress |
| EP-006 | Technical Blog | v0.6.0-beta | ⏳ Planned |
| EP-007 | Services | v0.7.0-beta | ⏳ Planned |
| EP-008 | Resume | v0.8.0-beta | ⏳ Planned |
| EP-009 | Contact | v0.9.0-rc | ⏳ Planned |
| EP-010 | Production Release | v1.0.0 | ⏳ Planned |

**Status Note:** EP-001, EP-002, EP-003, and EP-004 have been completed, establishing the repository governance, static site generation (SSG) platform foundation, NOVA design system, global layout, Home Experience, and modular About Experience (`/about`). EP-005 (`Portfolio`) is currently in progress under Sprint 03 (`SPR-003`) targeting `v0.5.0-beta`.

---

# 🚀 EP-001 Project Foundation

## Feature: Repository Foundation

### User Story

**As a developer**

I want a professional repository structure

So that the project is scalable and maintainable.

### Acceptance Criteria

- [x] Repository created.
- [x] README completed.
- [x] LICENSE included.
- [x] Documentation structure created.
- [x] Standards folder created.

### Technical Tasks

- [x] Create repository.
- [x] Configure Git.
- [x] Configure documentation.
- [x] Configure folder structure.

### Definition of Done

- [x] Repository published.
- [x] Documentation reviewed.
- [x] Structure approved.

---

## Feature: Documentation

### User Story

**As a developer**

I want standardized documentation

So that every project follows the same engineering practices.

### Acceptance Criteria

- [x] Documentation Index created.
- [x] Project Charter completed.
- [x] Master Document completed.
- [x] Product Vision completed.
- [x] Product Roadmap completed.
- [x] Product Backlog completed.

### Technical Tasks

- [x] Write documentation.
- [x] Review formatting.
- [x] Validate cross references.

### Definition of Done

- [x] Documentation versioned.
- [x] Markdown validated.
- [x] Internal links verified.

---

## Feature: Engineering Standards

### User Story

**As a development team**

We want engineering standards

So that all projects follow consistent practices.

### Acceptance Criteria

- [x] Documentation Standard.
- [x] Repository Standard.
- [x] Markdown Style Guide.
- [x] Git Standard.
- [x] Branching Standard.
- [x] Versioning Standard.
- [x] Coding Standard.

### Technical Tasks

- [x] Create STD documents.
- [x] Review standards.
- [x] Reference standards from Master Document.

### Definition of Done

- [x] Standards approved.
- [x] References updated.

---

# 🎨 EP-002 Platform Foundation

**Status:** Completed

**Target Release:** v0.2.0-alpha

## Feature Overview

The objective of this Epic is to establish the technical platform required for Project NOVA, including Angular Static Site Generation (SSG), UI dependencies, application architecture, routing, layout, and the initial NOVA design system.

### FE-001 Angular Workspace

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-001 | Create Angular SSG project | 🔴 High | ✅ Completed |
| US-002 | Configure Git repository | 🔴 High | ✅ Completed |
| US-003 | Configure .gitignore | 🔴 High | ✅ Completed |

### FE-002 UI Foundation

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-004 | Install Tailwind CSS v4 | 🔴 High | ✅ Completed |
| US-005 | Install Flowbite | 🔴 High | ✅ Completed |
| US-006 | Configure Theme & Theme Service | 🟡 Medium | ✅ Completed |

### FE-003 Application Layout

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-007 | Create Main Layout | 🔴 High | ✅ Completed |
| US-008 | Build Navigation Bar | 🔴 High | ✅ Completed |
| US-009 | Build Footer | 🔴 High | ✅ Completed |

### FE-004 Routing

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-010 | Configure Angular Routing | 🔴 High | ✅ Completed |

**Configured Routes:**

- `/`
- `/about`
- `/portfolio`
- `/services`
- `/blog`
- `/resume`
- `/contact`
- `/**` (Not Found fallback)

### FE-005 Project Architecture

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-011 | Create Core structure | 🔴 High | ✅ Completed |
| US-012 | Create Shared structure | 🔴 High | ✅ Completed |
| US-013 | Organize application folders | 🔴 High | ✅ Completed |

### FE-006 Design System

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-014 | Configure Typography (`Manrope` & `Inter`) | 🟡 Medium | ✅ Completed |
| US-015 | Configure Color Palette (`#101D33` / `#7BADE8` & semantic tokens) | 🟡 Medium | ✅ Completed |
| US-016 | Configure Spacing Scale & Surfaces | 🟡 Medium | ✅ Completed |
| US-017 | Configure Icons | 🟡 Medium | ✅ Completed |

### Technical Notes

- Angular 21 is used as the application framework with Static Site Generation (SSG) and route prerendering.
- Tailwind CSS v4 is installed and configured via `@theme` design tokens.
- Flowbite is installed and integrated with static prerendering compatibility.
- Custom theme service supports light and dark modes seamlessly.
- The application follows a feature-oriented architecture.
- The application uses standalone Angular components.

### Definition of Done

- [x] Angular SSG compiles and prerenders successfully.
- [x] Tailwind CSS v4 is configured.
- [x] Flowbite integration is validated in browser and static builds.
- [x] Global theme and theme service are configured.
- [x] Application layout is operational.
- [x] Navigation Bar is functional.
- [x] Footer is functional.
- [x] Expected routes are configured.
- [x] Feature-oriented architecture is established.
- [x] Design system foundations are configured.
- [x] Responsive behavior is verified.
- [x] Documentation is updated.

---

# 🏠 EP-003 Home Experience

**Status:** Completed

**Target Release:** v0.3.0-alpha

## Feature Overview

The objective of this Epic is to implement the primary landing page experience, introducing the personal brand, value proposition, core services, and technical positioning.

### FE-007 Home Landing Page

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-018 | Build Hero Section with value proposition | 🔴 High | ✅ Completed |
| US-019 | Add primary Call to Action (CTA) elements | 🔴 High | ✅ Completed |
| US-020 | Implement Services & Capabilities overview | 🔴 High | ✅ Completed |
| US-021 | Showcase Skills & Featured Highlights | 🟡 Medium | ✅ Completed |
| US-022 | Integrate Social & Contact Links | 🟡 Medium | ✅ Completed |

---

# 👨‍💻 EP-004 About

**Status:** Completed

**Target Release:** v0.4.0-alpha

## Feature Overview

The objective of this Epic is to deliver a cohesive, responsive About Experience (`/about`) communicating José Carlos Joaquín Vázquez's engineering profile, verified career timeline, technical stack, academic education, certifications, and engineering principles under the NOVA Design System (`BRAND-001`) and Angular 21 SSG.

### FE-008 About Experience Page

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-013 | Build About Hero section with professional biography, engineering philosophy, and BridgeByte Technologies context | 🔴 High | ✅ Completed |
| US-014 | Build interactive career and milestone timeline with responsive vertical alignment and category filtering | 🔴 High | ✅ Completed |
| US-015 | Present core technical skills, engineering principles, and tooling stack across Full Stack, .NET, SQL Server, and ETL domains | 🔴 High | ✅ Completed |
| US-016 | Display academic education (ITSJC), ELASH II B1 English, and verified technical certifications | 🟡 Medium | ✅ Completed |
| US-017 | Ensure seamless Light/Dark mode contrast, route SEO/Open Graph metadata, and Angular SSG static prerendering (`npm run build`) | 🔴 High | ✅ Completed |

### Definition of Done

- [x] Modular `about` feature structure (`about-page`, `about-hero`, `about-timeline`, `about-principles`, `about-cta`) implemented.
- [x] Verified CV trajectory, skills, education, and certifications structured in `about.data.ts` and `about.model.ts`.
- [x] Light and Dark themes validated with NOVA semantic tokens.
- [x] SEO `Title` and Open Graph `Meta` tags configured and verified via `npm run build` SSG prerendering.
- [x] Documentation updated in `SPR-002`, `PRD-003`, and `docs/README.md`.

---

# 💼 EP-005 Portfolio

**Status:** In Progress

**Target Release:** v0.5.0-beta

## Feature Overview

The objective of this Epic is to deliver a curated, filterable, and searchable Portfolio Experience (`/portfolio`) showcasing real software engineering projects and case studies across Full Stack, Backend/Enterprise, Data/ETL, and Mobile domains with Light/Dark theme support, SEO metadata, and Angular 21 SSG prerendering.

### FE-009 Portfolio Experience Page

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-023 | Browse curated gallery of real software projects with context, role/organization details, and tech stack badges | 🔴 High | ✅ Completed |
| US-024 | Filter projects by engineering category (`All`, `Full Stack & Web`, `Backend & Enterprise`, `Data & ETL`, `Mobile`) | 🔴 High | ✅ Completed |
| US-025 | Search projects by keyword, technology, role, or domain with Angular Signals | 🟡 Medium | ✅ Completed |
| US-026 | Inspect detailed project case studies (problem, solution, architecture highlights, outcomes, confidentiality notes, and links) in a modal | 🔴 High | ✅ Completed |
| US-027 | Support Light/Dark NOVA themes, route SEO/Open Graph tags, and clean Angular SSG prerendering | 🔴 High | ✅ Completed |

## Planned & Implemented Features

- Project Gallery (`portfolio-hero`, `portfolio-grid`)
- Category & Keyword Filters (`portfolio-filters`)
- Project Case Study Modal (`portfolio-detail-modal`)
- Closing CTA (`portfolio-cta`)

---

# 📰 EP-006 Technical Blog

**Status:** Planned

**Target Release:** v0.6.0-beta

## Planned Features

- Blog
- Categories
- Markdown Articles
- Search
- Tags

---

# 🛠️ EP-007 Services

**Status:** Planned

**Target Release:** v0.7.0-beta

## Planned Features

- Consulting
- Software Development
- Architecture
- Digital Transformation
- Contact CTA

---

# 📄 EP-008 Resume

**Status:** Planned

**Target Release:** v0.8.0-beta

## Planned Features

- Experience
- Skills
- Education
- Download CV

---

# 📬 EP-009 Contact

**Status:** Planned

**Target Release:** v0.9.0-rc

## Planned Features

- Contact Form
- Email
- Social Links
- Validation

---

# 🚀 EP-010 Production Release

**Status:** Planned

**Target Release:** v1.0.0

## Planned Features

- SEO
- Analytics
- Accessibility
- Performance
- Deployment
- Monitoring

---

# 🎯 Backlog Prioritization

| Priority | Description |
|----------|-------------|
| 🔴 High | Required for current Sprint or critical product functionality |
| 🟡 Medium | Planned for upcoming Sprint or required supporting functionality |
| 🟢 Low | Future enhancement or non-critical improvement |

---

# 📊 Backlog Management

The Product Backlog is continuously maintained and refined.

The following rules apply:

- User Stories must have clear objectives and acceptance criteria.
- Every User Story must belong to a Feature and an Epic.
- Priorities must reflect product value, dependencies, and implementation needs.
- Status updates must reflect actual implementation progress.
- Completed User Stories must satisfy their acceptance criteria.
- Sprint-level progress must be consistent with the corresponding Sprint document.
- Changes to the Product Backlog must be reviewed and documented.

**Status Definitions:**

| Status | Meaning |
|--------|---------|
| ⏳ Planned / Pending | Not yet implemented or started |
| 🔄 In Progress | Currently under implementation |
| ✅ Completed | Implementation and acceptance criteria completed |
| 🚫 Blocked | Cannot proceed due to an unresolved dependency or issue |

---

# 🔗 Related Documents

## Governance

- GOV-001 Project Charter
- GOV-002 Master Document

## Product

- PRD-001 Product Vision
- PRD-002 Product Roadmap

## Sprint

- SPR-001 Sprint 01
- SPR-002 Sprint 02
- SPR-003 Sprint 03

## Standards

- STD-001 Documentation Standard
- STD-002 Repository Standard
- STD-003 Markdown Style Guide
- STD-004 Git Standard
- STD-005 Branching Standard
- STD-006 Versioning Standard
- STD-007 Coding Standard

---

# 📋 Revision History

| Version | Date | Description | Author |
|----------|------|-------------|--------|
| 1.0 | July 2026 | Initial version | José Carlos |
| 1.1 | November 4, 2026 | Updated Epic statuses, incorporated Sprint 01 User Stories, documented technical implementation progress, and aligned backlog with SPR-001 v1.1. | José Carlos |
| 1.2 | December 9, 2026 | Updated rendering architecture from SSR to SSG, marked EP-002 and EP-003 stories as Completed, and aligned design system and technical notes with the current implementation. | José Carlos |
| 1.3 | December 10, 2026 | Updated US-014 typography nomenclature (`Manrope` & `Inter`) to match `src/styles.css` and `BRAND-001`. | José Carlos |
| 1.4 | December 15, 2026 | Marked EP-004 (`About`) and Sprint 02 user stories (`US-013`–`US-017`) as Completed and added `SPR-002` reference. | José Carlos |
| 1.5 | December 15, 2026 | Updated EP-005 (`Portfolio`) to In Progress under `SPR-003` (`v0.5.0-beta`), added `FE-009` stories (`US-023`–`US-027`), and linked `SPR-003`. | José Carlos |

---

# 🌟 Closing Statement

> "A great product is built one backlog item at a time, guided by vision, refined through planning, and delivered through disciplined execution."# 📋 Product Backlog

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | PRD-003 |
| **Document** | Product Backlog |
| **Version** | 1.5 |
| **Status** | Active |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | PRD-001 Product Vision, PRD-002 Product Roadmap, SPR-001 Sprint 01, SPR-002 Sprint 02, SPR-003 Sprint 03 |
| **Created** | July 2026 |
| **Last Updated** | December 15, 2026 |

---

# 📖 Purpose

The Product Backlog is the prioritized list of product work for Project NOVA.

It organizes the project into Epics, Features, User Stories, Acceptance Criteria, Technical Tasks, and Definition of Done, serving as the primary source for Sprint Planning and product development.

The Product Backlog is maintained throughout the product lifecycle. Items may be refined, reprioritized, added, or removed as the project evolves.

---

# 📚 Backlog Hierarchy

Project

↓

Epic

↓

Feature

↓

User Story

↓

Acceptance Criteria

↓

Technical Tasks

↓

Definition of Done

---

# 🏗️ Epic Overview

| Epic ID | Epic | Release | Status |
|----------|------|----------|--------|
| EP-001 | Project Foundation | v0.1.0-alpha | ✅ Completed |
| EP-002 | Platform Foundation | v0.2.0-alpha | ✅ Completed |
| EP-003 | Home Experience | v0.3.0-alpha | ✅ Completed |
| EP-004 | About | v0.4.0-alpha | ✅ Completed |
| EP-005 | Portfolio | v0.5.0-beta | ✅ Completed |
| EP-006 | Technical Blog | v0.6.0-beta | ⏳ Planned |
| EP-007 | Services | v0.7.0-beta | ⏳ Planned |
| EP-008 | Resume | v0.8.0-beta | ⏳ Planned |
| EP-009 | Contact | v0.9.0-rc | ⏳ Planned |
| EP-010 | Production Release | v1.0.0 | ⏳ Planned |

**Status Note:** EP-001 through EP-005 have been completed, establishing the repository governance, static site generation (SSG) platform foundation, NOVA design system, global layout, Home Experience, modular About Experience (`/about`), and filterable Portfolio Experience (`/portfolio`) under `v0.5.0-beta`.

---

# 🚀 EP-001 Project Foundation

## Feature: Repository Foundation

### User Story

**As a developer**

I want a professional repository structure

So that the project is scalable and maintainable.

### Acceptance Criteria

- [x] Repository created.
- [x] README completed.
- [x] LICENSE included.
- [x] Documentation structure created.
- [x] Standards folder created.

### Technical Tasks

- [x] Create repository.
- [x] Configure Git.
- [x] Configure documentation.
- [x] Configure folder structure.

### Definition of Done

- [x] Repository published.
- [x] Documentation reviewed.
- [x] Structure approved.

---

## Feature: Documentation

### User Story

**As a developer**

I want standardized documentation

So that every project follows the same engineering practices.

### Acceptance Criteria

- [x] Documentation Index created.
- [x] Project Charter completed.
- [x] Master Document completed.
- [x] Product Vision completed.
- [x] Product Roadmap completed.
- [x] Product Backlog completed.

### Technical Tasks

- [x] Write documentation.
- [x] Review formatting.
- [x] Validate cross references.

### Definition of Done

- [x] Documentation versioned.
- [x] Markdown validated.
- [x] Internal links verified.

---

## Feature: Engineering Standards

### User Story

**As a development team**

We want engineering standards

So that all projects follow consistent practices.

### Acceptance Criteria

- [x] Documentation Standard.
- [x] Repository Standard.
- [x] Markdown Style Guide.
- [x] Git Standard.
- [x] Branching Standard.
- [x] Versioning Standard.
- [x] Coding Standard.

### Technical Tasks

- [x] Create STD documents.
- [x] Review standards.
- [x] Reference standards from Master Document.

### Definition of Done

- [x] Standards approved.
- [x] References updated.

---

# 🎨 EP-002 Platform Foundation

**Status:** Completed

**Target Release:** v0.2.0-alpha

## Feature Overview

The objective of this Epic is to establish the technical platform required for Project NOVA, including Angular Static Site Generation (SSG), UI dependencies, application architecture, routing, layout, and the initial NOVA design system.

### FE-001 Angular Workspace

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-001 | Create Angular SSG project | 🔴 High | ✅ Completed |
| US-002 | Configure Git repository | 🔴 High | ✅ Completed |
| US-003 | Configure .gitignore | 🔴 High | ✅ Completed |

### FE-002 UI Foundation

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-004 | Install Tailwind CSS v4 | 🔴 High | ✅ Completed |
| US-005 | Install Flowbite | 🔴 High | ✅ Completed |
| US-006 | Configure Theme & Theme Service | 🟡 Medium | ✅ Completed |

### FE-003 Application Layout

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-007 | Create Main Layout | 🔴 High | ✅ Completed |
| US-008 | Build Navigation Bar | 🔴 High | ✅ Completed |
| US-009 | Build Footer | 🔴 High | ✅ Completed |

### FE-004 Routing

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-010 | Configure Angular Routing | 🔴 High | ✅ Completed |

**Configured Routes:**

- `/`
- `/about`
- `/portfolio`
- `/services`
- `/blog`
- `/resume`
- `/contact`
- `/**` (Not Found fallback)

### FE-005 Project Architecture

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-011 | Create Core structure | 🔴 High | ✅ Completed |
| US-012 | Create Shared structure | 🔴 High | ✅ Completed |
| US-013 | Organize application folders | 🔴 High | ✅ Completed |

### FE-006 Design System

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-014 | Configure Typography (`Manrope` & `Inter`) | 🟡 Medium | ✅ Completed |
| US-015 | Configure Color Palette (`#101D33` / `#7BADE8` & semantic tokens) | 🟡 Medium | ✅ Completed |
| US-016 | Configure Spacing Scale & Surfaces | 🟡 Medium | ✅ Completed |
| US-017 | Configure Icons | 🟡 Medium | ✅ Completed |

### Technical Notes

- Angular 21 is used as the application framework with Static Site Generation (SSG) and route prerendering.
- Tailwind CSS v4 is installed and configured via `@theme` design tokens.
- Flowbite is installed and integrated with static prerendering compatibility.
- Custom theme service supports light and dark modes seamlessly.
- The application follows a feature-oriented architecture.
- The application uses standalone Angular components.

### Definition of Done

- [x] Angular SSG compiles and prerenders successfully.
- [x] Tailwind CSS v4 is configured.
- [x] Flowbite integration is validated in browser and static builds.
- [x] Global theme and theme service are configured.
- [x] Application layout is operational.
- [x] Navigation Bar is functional.
- [x] Footer is functional.
- [x] Expected routes are configured.
- [x] Feature-oriented architecture is established.
- [x] Design system foundations are configured.
- [x] Responsive behavior is verified.
- [x] Documentation is updated.

---

# 🏠 EP-003 Home Experience

**Status:** Completed

**Target Release:** v0.3.0-alpha

## Feature Overview

The objective of this Epic is to implement the primary landing page experience, introducing the personal brand, value proposition, core services, and technical positioning.

### FE-007 Home Landing Page

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-018 | Build Hero Section with value proposition | 🔴 High | ✅ Completed |
| US-019 | Add primary Call to Action (CTA) elements | 🔴 High | ✅ Completed |
| US-020 | Implement Services & Capabilities overview | 🔴 High | ✅ Completed |
| US-021 | Showcase Skills & Featured Highlights | 🟡 Medium | ✅ Completed |
| US-022 | Integrate Social & Contact Links | 🟡 Medium | ✅ Completed |

---

# 👨‍💻 EP-004 About

**Status:** Completed

**Target Release:** v0.4.0-alpha

## Feature Overview

The objective of this Epic is to deliver a cohesive, responsive About Experience (`/about`) communicating José Carlos Joaquín Vázquez's engineering profile, verified career timeline, technical stack, academic education, certifications, and engineering principles under the NOVA Design System (`BRAND-001`) and Angular 21 SSG.

### FE-008 About Experience Page

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-013 | Build About Hero section with professional biography, engineering philosophy, and BridgeByte Technologies context | 🔴 High | ✅ Completed |
| US-014 | Build interactive career and milestone timeline with responsive vertical alignment and category filtering | 🔴 High | ✅ Completed |
| US-015 | Present core technical skills, engineering principles, and tooling stack across Full Stack, .NET, SQL Server, and ETL domains | 🔴 High | ✅ Completed |
| US-016 | Display academic education (ITSJC), ELASH II B1 English, and verified technical certifications | 🟡 Medium | ✅ Completed |
| US-017 | Ensure seamless Light/Dark mode contrast, route SEO/Open Graph metadata, and Angular SSG static prerendering (`npm run build`) | 🔴 High | ✅ Completed |

### Definition of Done

- [x] Modular `about` feature structure (`about-page`, `about-hero`, `about-timeline`, `about-principles`, `about-cta`) implemented.
- [x] Verified CV trajectory, skills, education, and certifications structured in `about.data.ts` and `about.model.ts`.
- [x] Light and Dark themes validated with NOVA semantic tokens.
- [x] SEO `Title` and Open Graph `Meta` tags configured and verified via `npm run build` SSG prerendering.
- [x] Documentation updated in `SPR-002`, `PRD-003`, and `docs/README.md`.

---

# 💼 EP-005 Portfolio

**Status:** Completed

**Target Release:** v0.5.0-beta

## Feature Overview

The objective of this Epic is to deliver a curated, filterable, and searchable Portfolio Experience (`/portfolio`) showcasing real software engineering projects and case studies across Full Stack, Backend/Enterprise, Data/ETL, and Mobile domains with Light/Dark theme support, SEO metadata, and Angular 21 SSG prerendering.

### FE-009 Portfolio Experience Page

| ID | User Story | Priority | Status |
|----|------------|----------|--------|
| US-023 | Browse curated gallery of real software projects with context, role/organization details, and tech stack badges | 🔴 High | ✅ Completed |
| US-024 | Filter projects by engineering category (`All`, `Full Stack & Web`, `Backend & Enterprise`, `Data & ETL`, `Mobile`) | 🔴 High | ✅ Completed |
| US-025 | Search projects by keyword, technology, role, or domain with Angular Signals | 🟡 Medium | ✅ Completed |
| US-026 | Inspect detailed project case studies (problem, solution, architecture highlights, outcomes, confidentiality notes, and links) in a modal | 🔴 High | ✅ Completed |
| US-027 | Support Light/Dark NOVA themes, route SEO/Open Graph tags, and clean Angular SSG prerendering | 🔴 High | ✅ Completed |

### Implemented Features

- Project Gallery (`portfolio-hero`, `portfolio-grid`)
- Category & Keyword Filters (`portfolio-filters`)
- Project Case Study Modal (`portfolio-detail-modal`)
- Closing CTA (`portfolio-cta`)

---

# 📰 EP-006 Technical Blog

**Status:** Planned

**Target Release:** v0.6.0-beta

## Planned Features

- Blog
- Categories
- Markdown Articles
- Search
- Tags

---

# 🛠️ EP-007 Services

**Status:** Planned

**Target Release:** v0.7.0-beta

## Planned Features

- Consulting
- Software Development
- Architecture
- Digital Transformation
- Contact CTA

---

# 📄 EP-008 Resume

**Status:** Planned

**Target Release:** v0.8.0-beta

## Planned Features

- Experience
- Skills
- Education
- Download CV

---

# 📬 EP-009 Contact

**Status:** Planned

**Target Release:** v0.9.0-rc

## Planned Features

- Contact Form
- Email
- Social Links
- Validation

---

# 🚀 EP-010 Production Release

**Status:** Planned

**Target Release:** v1.0.0

## Planned Features

- SEO
- Analytics
- Accessibility
- Performance
- Deployment
- Monitoring

---

# 🎯 Backlog Prioritization

| Priority | Description |
|----------|-------------|
| 🔴 High | Required for current Sprint or critical product functionality |
| 🟡 Medium | Planned for upcoming Sprint or required supporting functionality |
| 🟢 Low | Future enhancement or non-critical improvement |

---

# 📊 Backlog Management

The Product Backlog is continuously maintained and refined.

The following rules apply:

- User Stories must have clear objectives and acceptance criteria.
- Every User Story must belong to a Feature and an Epic.
- Priorities must reflect product value, dependencies, and implementation needs.
- Status updates must reflect actual implementation progress.
- Completed User Stories must satisfy their acceptance criteria.
- Sprint-level progress must be consistent with the corresponding Sprint document.
- Changes to the Product Backlog must be reviewed and documented.

**Status Definitions:**

| Status | Meaning |
|--------|---------|
| ⏳ Planned / Pending | Not yet implemented or started |
| 🔄 In Progress | Currently under implementation |
| ✅ Completed | Implementation and acceptance criteria completed |
| 🚫 Blocked | Cannot proceed due to an unresolved dependency or issue |

---

# 🔗 Related Documents

## Governance

- GOV-001 Project Charter
- GOV-002 Master Document

## Product

- PRD-001 Product Vision
- PRD-002 Product Roadmap

## Sprint

- SPR-001 Sprint 01
- SPR-002 Sprint 02
- SPR-003 Sprint 03

## Standards

- STD-001 Documentation Standard
- STD-002 Repository Standard
- STD-003 Markdown Style Guide
- STD-004 Git Standard
- STD-005 Branching Standard
- STD-006 Versioning Standard
- STD-007 Coding Standard

---

# 📋 Revision History

| Version | Date | Description | Author |
|----------|------|-------------|--------|
| 1.0 | July 2026 | Initial version | José Carlos |
| 1.1 | November 4, 2026 | Updated Epic statuses, incorporated Sprint 01 User Stories, documented technical implementation progress, and aligned backlog with SPR-001 v1.1. | José Carlos |
| 1.2 | December 9, 2026 | Updated rendering architecture from SSR to SSG, marked EP-002 and EP-003 stories as Completed, and aligned design system and technical notes with the current implementation. | José Carlos |
| 1.3 | December 10, 2026 | Updated US-014 typography nomenclature (`Manrope` & `Inter`) to match `src/styles.css` and `BRAND-001`. | José Carlos |
| 1.4 | December 15, 2026 | Marked EP-004 (`About`) and Sprint 02 user stories (`US-013`–`US-017`) as Completed and added `SPR-002` reference. | José Carlos |
| 1.5 | December 15, 2026 | Marked EP-005 (`Portfolio`) and `FE-009` stories (`US-023`–`US-027`) as Completed under `SPR-003` (`v0.5.0-beta`) and linked `SPR-003`. | José Carlos |

---

# 🌟 Closing Statement

> "A great product is built one backlog item at a time, guided by vision, refined through planning, and delivered through disciplined execution."
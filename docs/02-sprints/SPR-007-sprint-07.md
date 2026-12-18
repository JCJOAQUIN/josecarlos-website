# 🏃 Sprint 07 — Contact

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-007 |
| **Document** | Sprint 07 |
| **Version** | 1.0 |
| **Status** | In Progress |
| **Author** | José Carlos |
| **Company** | BridgeByte Technologies |
| **Framework** | BridgeByte Engineering Framework (BBEF) |
| **Related Documents** | GOV-002 Master Document, PRD-002 Product Roadmap, PRD-003 Product Backlog, PRD-004 Release Plan, BRAND-001 Visual Identity, SPR-006 Sprint 06, STD-004 Git Standard, STD-007 Coding Standard |
| **Created** | December 18, 2026 |
| **Last Updated** | December 18, 2026 |

---

# 🎯 Sprint Overview

| Property | Value |
|----------|-------|
| **Sprint Number** | Sprint 07 |
| **Sprint Name** | Contact (`EP-009`) |
| **Target Release** | `v0.9.0-rc` |
| **Branch** | `feature/sprint-07-contact` |
| **Status** | In Progress |
| **Start Date** | December 18, 2026 |
| **Target End Date** | TBD |

---

# 🏁 Sprint Goal

Deliver a clear, accessible, and recruiter-/client-ready **Contact Experience** (`/contact`) enabling visitors to reach **José Carlos Joaquín Vázquez** through a validated contact form with a decoupled submission service (ready to connect an external SSG-compatible provider later), direct communication channels, and social links under the NOVA Design System (`BRAND-001`) and Angular 21 SSG.

---

# 📋 Sprint Scope (`EP-009`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-040** | EP-009 | As a prospective client, recruiter, or collaborator, I want to fill out a clear contact form with client-side validation and feedback states so that I can send an inquiry without friction. | High | 🔄 In Progress |
| **US-041** | EP-009 | As a visitor preferring direct outreach, I want access to email (with quick copy / `mailto:` fallback) and verified social/developer profiles (GitHub, LinkedIn) so that I can contact through my preferred channel. | High | ⏳ Planned |
| **US-042** | EP-009 | As a developer maintaining Project NOVA, I want form submission encapsulated behind a decoupled service adapter so that an external form provider can be plugged in later without rewriting UI components. | High | ⏳ Planned |
| **US-043** | EP-009 | As a user on any device or theme mode, I want `/contact` to render cleanly in Light and Dark themes, expose route SEO/Open Graph metadata, and prerender via Angular SSG (`npm run build`). | High | ⏳ Planned |

## Out of Scope

- Selecting or committing to a final third-party email/form provider or serverless backend (left configurable via adapter).
- Custom CRM, ticketing system, or persistent database for contact inquiries.
- Final SEO, analytics, accessibility, and performance production audit (`EP-010` — `v1.0.0`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-07-01** | US-040, US-041 | Define typed contact domain models (`ContactHeroContent`, `ContactChannelItem`, `ContactInquiryPayload`, `ContactSubmissionState`, `ContactCtaContent`) in `src/app/features/contact/models/contact.model.ts`. | Architecture | ⏳ Planned |
| **TSK-07-02** | US-040, US-041 | Create structured contact dataset (`contact.data.ts`) with hero copy, direct email/availability details, social links, inquiry topics, and CTA content. | Data / Content | ⏳ Planned |
| **TSK-07-03** | US-042 | Implement a decoupled `ContactSubmissionService` (`idle`, `submitting`, `success`, `error`) with provider adapter interface and safe fallback (`mailto:` / clipboard copy) for Angular SSG. | Architecture / Services | ⏳ Planned |
| **TSK-07-04** | US-040 | Build **Contact Hero** (`contact-hero`) communicating availability, collaboration focus, and response expectations. | UI / Feature | ⏳ Planned |
| **TSK-07-05** | US-040 | Build **Contact Form** (`contact-form`) with reactive validation, Signal-based submission state, basic honeypot spam guard, and accessible error/confirmation messages. | UI / Feature | ⏳ Planned |
| **TSK-07-06** | US-041 | Build **Direct Channels & Social Links** (`contact-channels`) with one-click email copy feedback and external links (`target="_blank"`, `rel="noopener noreferrer"`). | UI / Feature | ⏳ Planned |
| **TSK-07-07** | US-043 | Build **Contact Closing CTA** (`contact-cta`), assemble `contact-page`, configure SEO/Open Graph metadata (`Title`, `Meta`), and validate `npm run build` SSG prerendering with `afterNextRender`. | SSG / SEO | ⏳ Planned |
| **TSK-07-08** | All | Update `SPR-007`, `PRD-003`, and `docs/README.md` upon completion before merging `feature/sprint-07-contact` into `develop` and tagging `v0.9.0-rc`. | Documentation | ⏳ Planned |

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for headings, card titles, and section markers; `Inter` for labels, form inputs, helper text, and body copy.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` semantic tokens (`bg-nova-background`, `bg-nova-surface`, `bg-nova-card`, `border-nova-border`, `text-nova-title`, `text-nova-text`, `text-nova-primary`, `text-nova-secondary`).
- **Component Structure (`src/app/features/contact/`):**
  - Modular standalone components (`ChangeDetectionStrategy.OnPush`) under `pages/contact-page/`, `components/` (`contact-hero`, `contact-form`, `contact-channels`, `contact-cta`), `models/`, `data/`, and `services/`.
  - Keep browser-only APIs (such as clipboard access and Flowbite initialization) SSR/SSG-safe via `afterNextRender` or platform checks.

---

# ✅ Definition of Done (DoD)

- [ ] Core feature user stories (`US-040` – `US-043`) and implementation tasks (`TSK-07-01` – `TSK-07-07`) are implemented.
- [ ] Contact form validation, submission states, copy-to-clipboard email action, and social links work cleanly across mobile, tablet, and desktop viewports in Light and Dark modes.
- [ ] Submission logic is isolated behind `ContactSubmissionService` so a real provider can be connected later without UI refactoring.
- [ ] `npm run build` completes cleanly for browser and server bundles without SSR/SSG runtime errors.
- [ ] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [ ] Documentation (`SPR-007`, `PRD-003`, `docs/README.md`) is finalized prior to merging `feature/sprint-07-contact` into `develop` and tagging `v0.9.0-rc`.

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 18, 2026 | Initial Sprint 07 plan created for EP-009 Contact (`v0.9.0-rc`). | José Carlos |

---

# 🌟 Closing Statement

> *"Good engineering builds reliable systems; clear communication opens the doors to build them together."*
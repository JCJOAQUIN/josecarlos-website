# 🏃 Sprint 07 — Contact

---

# 📄 Document Information

| Property | Value |
|----------|-------|
| **Project** | Project NOVA |
| **Project ID** | BBT-NOVA-001 |
| **Document Code** | SPR-007 |
| **Document** | Sprint 07 |
| **Version** | 1.1 |
| **Status** | Completed |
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
| **Status** | Completed |
| **Start Date** | December 18, 2026 |
| **Target End Date** | December 18, 2026 |

---

# 🏁 Sprint Goal

Deliver a clear, accessible, and recruiter-/client-ready **Contact Experience** (`/contact`) enabling visitors to reach **José Carlos Joaquín Vázquez** through a validated contact form with a Web3Forms adapter (`ContactSubmissionService`), direct communication channels, and social links under the NOVA Design System (`BRAND-001`) and Angular 21 SSG for static hosting on HostGator.

---

# 📋 Sprint Scope (`EP-009`)

## Included User Stories

| Story ID | Epic | User Story | Priority | Status |
|----------|------|------------|----------|--------|
| **US-040** | EP-009 | As a prospective client, recruiter, or collaborator, I want to fill out a clear contact form with client-side validation and feedback states so that I can send an inquiry without friction. | High | ✅ Completed |
| **US-041** | EP-009 | As a visitor preferring direct outreach, I want access to email (with quick copy / `mailto:` fallback) and verified social/developer profiles (GitHub, LinkedIn) so that I can contact through my preferred channel. | High | ✅ Completed |
| **US-042** | EP-009 | As a developer maintaining Project NOVA, I want form submission encapsulated behind a decoupled service adapter so that an external form provider can be plugged in later without rewriting UI components. | High | ✅ Completed |
| **US-043** | EP-009 | As a user on any device or theme mode, I want `/contact` to render cleanly in Light and Dark themes, expose route SEO/Open Graph metadata, and prerender via Angular SSG (`npm run build`). | High | ✅ Completed |

## Out of Scope

- Custom CRM, ticketing system, or persistent database for contact inquiries.
- Server-side email transport on HostGator (handled via Web3Forms API adapter).
- Browser favicon/tab icon asset set and final cross-page copy polish (deferred to final pre-`v1.0.0` pass).
- Final SEO, analytics, accessibility, and performance production audit (`EP-010` — `v1.0.0`).

---

# 🛠️ Technical Breakdown & Tasks

| Task ID | Story | Description | Area | Status |
|---------|-------|-------------|------|--------|
| **TSK-07-01** | US-040, US-041 | Define typed contact domain models (`ContactHeroContent`, `ContactChannelItem`, `ContactInquiryPayload`, `ContactSubmissionResult`, `ContactSubmissionStatus`, `ContactCtaContent`) in `src/app/features/contact/models/model.ts`. | Architecture | ✅ Completed |
| **TSK-07-02** | US-040, US-041 | Create structured contact dataset (`contact.data.ts`) with hero copy, availability note, direct channels, inquiry topics, and CTA content; relocate CV asset to `assets/`. | Data / Content | ✅ Completed |
| **TSK-07-03** | US-042 | Implement `ContactSubmissionService` (`idle`, `submitting`, `success`, `error`) targeting Web3Forms (`https://api.web3forms.com/submit`) with honeypot guard and fallback handling for Angular SSG. | Architecture / Services | ✅ Completed |
| **TSK-07-04** | US-040 | Build **Contact Hero** (`contact-hero`) communicating availability, collaboration focus, and response expectations. | UI / Feature | ✅ Completed |
| **TSK-07-05** | US-040 | Build **Contact Form** (`contact-form`) with reactive validation, Signal-based submission state, `botcheck` honeypot spam guard, and accessible feedback messages. | UI / Feature | ✅ Completed |
| **TSK-07-06** | US-041 | Build **Direct Channels & Social Links** (`contact-channels`) with SSR-safe clipboard copy feedback and external links (`target="_blank"`, `rel="noopener noreferrer"`). | UI / Feature | ✅ Completed |
| **TSK-07-07** | US-043 | Build **Contact Closing CTA** (`contact-cta`), assemble `contact-page`, configure SEO/Open Graph metadata (`Title`, `Meta`), and verify clean `npm run build` SSG prerendering. | SSG / SEO | ✅ Completed |
| **TSK-07-08** | All | Update `SPR-007`, `PRD-003`, and `docs/README.md` upon completion before merging `feature/sprint-07-contact` into `develop` and tagging `v0.9.0-rc`. | Documentation | ✅ Completed |

---

# 🎨 Design & Architecture Guidelines

- **Typography (`BRAND-001`):** `Manrope` for headings, card titles, and section markers; `Inter` for labels, form inputs, helper text, and body copy.
- **Color Palette (`BRAND-001`):** Primary Navy `#101D33` and Accent Blue `#7BADE8` via Tailwind CSS v4 `@theme` semantic tokens (`bg-nova-background`, `bg-nova-surface`, `bg-nova-card`, `border-nova-border`, `text-nova-title`, `text-nova-text`, `text-nova-primary`, `text-nova-secondary`).
- **Component Structure (`src/app/features/contact/`):**
  - Modular standalone components (`ChangeDetectionStrategy.OnPush`) under `pages/contact-page/`, `components/` (`contact-hero`, `contact-form`, `contact-channels`, `contact-cta`), `models/model.ts`, `data/contact.data.ts`, and `services/contact-submission.service.ts`.
  - Keep browser-only APIs (such as clipboard access and Flowbite initialization) SSR/SSG-safe via platform checks.

---

# ✅ Definition of Done (DoD)

- [x] Core feature user stories (`US-040` – `US-043`) and implementation tasks (`TSK-07-01` – `TSK-07-07`) are implemented.
- [x] Contact form validation, submission states, copy-to-clipboard email action, and social links work cleanly across mobile, tablet, and desktop viewports in Light and Dark modes.
- [x] Submission logic is isolated behind `ContactSubmissionService` with the Web3Forms adapter ready for SSG deployment on HostGator.
- [x] `npm run build` completes cleanly for browser and server bundles without SSR/SSG runtime errors.
- [x] Code adheres to `STD-007 Coding Standard` and commits follow `STD-004 Git Standard`.
- [x] Documentation (`SPR-007`, `PRD-003`, `docs/README.md`) is finalized prior to merging `feature/sprint-07-contact` into `develop` and tagging `v0.9.0-rc`.

---

# 📋 Revision History

| Version | Date | Description | Author |
|---------|------|-------------|--------|
| 1.0 | December 18, 2026 | Initial Sprint 07 plan created for EP-009 Contact (`v0.9.0-rc`). | José Carlos |
| 1.1 | December 18, 2026 | Marked Sprint 07 as Completed after confirming Web3Forms adapter integration, CV asset relocation, and clean `npm run build` SSG output. | José Carlos |

---

# 🌟 Closing Statement

> *"Good engineering builds reliable systems; clear communication opens the doors to build them together."*
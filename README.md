# 🚀 Project NOVA

> The official repository for my personal software engineering platform and portfolio, built with Angular 21 Static Site Generation (SSG), Tailwind CSS v4, and developed under the BridgeByte Engineering Framework (BBEF).

![Angular](https://img.shields.io/badge/Angular-21-red?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss)
![Node.js](https://img.shields.io/badge/Node.js-24.x-green?logo=node.js)
![Rendering](https://img.shields.io/badge/Rendering-Angular%20SSG-purple)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Status](https://img.shields.io/badge/Status-v0.3.0--alpha%20%7C%20In%20Development-blue)

---

# 📖 Table of Contents

- [🚀 Project NOVA](#-project-nova)
- [📖 Table of Contents](#-table-of-contents)
- [🌉 Overview](#-overview)
- [✨ Features](#-features)
- [🛠 Technology Stack](#-technology-stack)
- [🏗 Architecture](#-architecture)
- [📂 Repository Structure](#-repository-structure)
- [🚀 Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development Server](#development-server)
  - [Production Static Build (SSG)](#production-static-build-ssg)
- [🧰 Available Scripts](#-available-scripts)
- [📚 Documentation](#-documentation)
- [🗺 Roadmap](#-roadmap)
    - [Current Release Status](#current-release-status)
    - [Completed Milestones](#completed-milestones)
    - [Upcoming Milestones](#upcoming-milestones)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [🌉 BridgeByte Technologies](#-bridgebyte-technologies)

---

# 🌉 Overview

Project NOVA (`BBT-NOVA-001`) is the official repository for the personal software engineering platform, portfolio, and technical knowledge hub of **José Carlos Joaquín Vázquez** under **BridgeByte Technologies**.

The project serves as:

- Personal Portfolio
- Professional Resume
- Technical Blog
- Software Engineering Showcase
- Technology Consulting Platform
- Laboratory for modern static web technologies

Project NOVA is developed following the **BridgeByte Engineering Framework (BBEF)**, which establishes standards for documentation, architecture, software quality, versioning, and project governance.

---

# ✨ Features

- **Angular 21 Standalone & Signals:** Modern component architecture with Angular Router.
- **Static Site Generation (SSG):** Route prerendering producing self-contained static HTML, CSS, and JS bundles in `dist/`.
- **NOVA Visual Identity (`BRAND-001`):** Dual-theme Light & Dark mode system (`#101D33` / `#7BADE8`) powered by `ThemeService`, `Manrope` headings, and `Inter` body typography.
- **Tailwind CSS v4 & Flowbite:** Configured via `@theme` design tokens with browser-safe static prerendering compatibility.
- **Responsive Global Shell:** Persistent `navbar`, layout `shell`, and `footer` across all configured routes.
- **Home Experience (`v0.3.0-alpha`):** Implemented hero section, engineering value proposition, capabilities overview, and responsive UI.
- **Planned Core Modules:** About, Portfolio, Services, Technical Blog, Interactive Resume, and Contact experiences.

---

# 🛠 Technology Stack

| Technology | Version / Configuration |
|------------|-------------------------|
| Angular | 21.x (Standalone Components & Signals) |
| Rendering | Angular SSG (Static Site Generation / Prerendering) |
| TypeScript | 5.x (Strict Mode) |
| Tailwind CSS | v4 (`@theme` tokens & class-based `.dark` variant) |
| Flowbite | 4.x (Static prerendering compatible) |
| Node.js | 24.x |
| npm | 11.x (`npm ci` lockfile synchronized) |
| Target Hosting | Static Web Hosting (Pre-built `dist/` bundle) |
| Git & GitHub | Repository Hosting & BBEF Branching Strategy |

---

# 🏗 Architecture

This project follows a modular, feature-oriented architecture separating core infrastructure, layout framing, reusable primitives, and route-level features:

```text
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── models/
│   │   └── services/        # ThemeService & singleton services
│   ├── features/
│   │   ├── about/
│   │   ├── blog/
│   │   ├── contact/
│   │   ├── home/            # Implemented (v0.3.0-alpha)
│   │   ├── portfolio/
│   │   ├── resume/
│   │   └── services/
│   ├── layout/
│   │   ├── components/
│   │   ├── footer/
│   │   ├── navbar/
│   │   └── shell/
│   ├── shared/
│   │   ├── components/
│   │   ├── directives/
│   │   ├── interfaces/
│   │   ├── pipes/
│   │   └── utils/
│   ├── app.config.ts
│   ├── app.routes.ts
│   └── app.ts
├── assets/
└── styles.css               # Tailwind CSS v4 @theme & NOVA tokens
```

---

# 📂 Repository Structure

```text
.
├── .github/
├── docs/
│   ├── 00-governance/       # GOV-001, GOV-002 (Active)
│   ├── 01-product/          # PRD-001 to PRD-004 (Active)
│   ├── 02-sprints/          # SPR-001 (Active)
│   ├── 03-brand/            # BRAND-001 Visual Identity (Active)
│   ├── 04-architecture/     # Planned
│   ├── 05-design-system/    # Planned
│   ├── 06-development/      # Planned
│   ├── 07-seo/              # Planned
│   ├── 08-marketing/        # Planned
│   ├── 09-assets/           # Planned
│   ├── 10-standards/        # STD-001 to STD-007 (Active)
│   ├── 11-template/         # TMP-001 to TMP-008 (Active)
│   └── README.md            # Documentation Index (DOC-INDEX)
├── public/
├── scripts/
├── src/
├── angular.json
├── package.json
├── package-lock.json
├── README.md
└── LICENSE
```

---

# 🚀 Getting Started

## Prerequisites

- Node.js 24+
- npm 11+
- Angular CLI 21+

---

## Installation

Clone the repository:

```bash
git clone https://github.com/JCJOAQUIN/josecarlos-website.git
```

Install dependencies cleanly from `package-lock.json`:

```bash
npm ci
```

---

## Development Server

```bash
npm start
```

Open your browser at:

```text
http://localhost:4200
```

---

## Production Static Build (SSG)

Generate the prerendered static site bundle into `dist/`:

```bash
npm run build
```

---

# 🧰 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Starts the local Angular development server (`ng serve`) |
| `npm run build` | Builds and prerenders the production SSG static bundle (`ng build`) |
| `npm run watch` | Builds the application in watch mode for development |
| `npm test` | Runs unit tests via Angular test runner (`ng test`) |

---

# 📚 Documentation

All project documentation is located in the `/docs` directory (`docs/README.md`).

Active documentation includes:

- **Governance (`00-governance/`):** `GOV-001` Project Charter, `GOV-002` Master Document
- **Product (`01-product/`):** `PRD-001` Product Vision, `PRD-002` Product Roadmap, `PRD-003` Product Backlog, `PRD-004` Release Plan
- **Sprints (`02-sprints/`):** `SPR-001` Sprint 01
- **Brand (`03-brand/`):** `BRAND-001` Visual Identity (`visual-identity.md`)
- **Standards (`10-standards/`):** `STD-001` through `STD-007` (BBEF Engineering Standards)
- **Templates (`11-template/`):** `TMP-001` through `TMP-008` (BBEF Documentation Templates)

---

# 🗺 Roadmap

### Current Release Status

```text
v0.3.0-alpha — Home Experience (Completed)
```

### Completed Milestones

- ✅ **`v0.1.0-alpha` — Project Foundation:** Repository structure, BBEF standards, and core product documentation (`EP-001`).
- ✅ **`v0.2.0-alpha` — Platform Foundation:** Angular 21 SSG workspace, Tailwind CSS v4, Flowbite integration, routing, global layout shell, and NOVA design system (`EP-002`).
- ✅ **`v0.3.0-alpha` — Home Experience:** Main landing page, hero section, value proposition, capabilities overview, and responsive Light/Dark UI (`EP-003`).

### Upcoming Milestones

- 🔄 **`v0.4.0-alpha` — About Experience:** Professional biography, career timeline, experience, education, and certifications (`EP-004`).
- ⏳ **`v0.5.0-beta` — Portfolio Experience:** Project gallery, category filters, and technical case studies (`EP-005`).
- ⏳ **`v0.6.0-beta` — Technical Blog:** Technical articles, tags, and reading experience (`EP-006`).
- ⏳ **`v0.7.0-beta` — Services Experience:** Consulting and software engineering offerings (`EP-007`).
- ⏳ **`v0.8.0-beta` — Resume Experience:** Interactive curriculum vitae and downloadable CV (`EP-008`).
- ⏳ **`v0.9.0-rc` — Contact Experience:** Validated contact form, social channels, and pre-release QA (`EP-009`).
- ⏳ **`v1.0.0` — Production Release:** SEO/sitemap validation, Lighthouse > 90 optimization, and public static hosting launch (`EP-010`).

---

# 🤝 Contributing

Contributions, suggestions, and feedback are welcome.

Please read:

- `CONTRIBUTING.md`
- `CODE_OF_CONDUCT.md`
- `docs/10-standards/` (`STD-004 Git Standard` & `STD-005 Branching Standard`)

before submitting contributions.

---

# 📄 License

This project is licensed under the MIT License.

See the `LICENSE` file for more information.

---

# 🌉 BridgeByte Technologies

**BridgeByte Technologies**

*"Building bridges between technology and business."*

Project developed under the **BridgeByte Engineering Framework (BBEF)**.

© 2026 BridgeByte Technologies. All rights reserved.
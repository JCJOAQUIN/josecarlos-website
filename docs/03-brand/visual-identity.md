# 🎨 Visual Identity

# 📄 Document Information

| Property | Value |
| --- | --- |
| **Document Code** | BRAND-001 |
| **Document Name** | Visual Identity |
| **Project** | Project NOVA |
| **Version** | 1.1 |
| **Status** | Active |
| **Owner** | José Carlos Joaquín Vázquez |
| **Created Date** | November 4, 2026 |
| **Last Updated** | December 9, 2026 |
| **Related Documents** | GOV-002 Master Document, PRD-001 Product Vision, PRD-002 Product Roadmap, SPR-001 Sprint 01, STD-001 Documentation Standard |

# 📖 Purpose

This document establishes the initial visual identity foundation for Project NOVA.

It defines the brand direction, official dual-mode color palette, typography hierarchy, surface roles, border radius, and elevation tokens implemented in the application stylesheet (`src/styles.css`) to support consistent user interface development across Project NOVA.

# 🎯 Brand Direction

Project NOVA is a software engineering platform and professional portfolio created to reflect technical precision, reliability, clarity, and modern engineering practices.

The visual identity should communicate:

* Professionalism and technical credibility.
* Clarity, structure, and readability.
* Modern software craftsmanship.
* Trustworthiness for recruiters, clients, and collaborators.
* Visual consistency across sections and devices, in both Light and Dark themes.

# 🌈 Color Palette

Project NOVA uses a dual-theme semantic color system built around deep navy (`#101D33`) and clear technical blues (`#1769AA` / `#7BADE8`), supported by clean neutral surfaces and high-contrast text tokens.

## Brand & Accent Colors

| Token | Role | Light Mode | Dark Mode | Usage |
| --- | --- | --- | --- | --- |
| `nova-primary` | Primary Brand Color | `#101D33` | `#7BADE8` | Primary brand emphasis, navigation highlights, key interactive elements |
| `nova-primary-hover` | Primary Hover State | `#172B49` | `#9BC2F2` | Hover and active states for primary interactive controls |
| `nova-secondary` | Secondary Accent Color | `#1769AA` | `#38A3D5` | Links, secondary actions, technical highlights, interactive accents |
| `nova-secondary-hover` | Secondary Hover State | `#12558C` | `#65BDE5` | Hover states for links and secondary actions |

## Typography & Neutral Colors

| Token | Role | Light Mode | Dark Mode | Usage |
| --- | --- | --- | --- | --- |
| `nova-title` | Heading Text | `#343A40` | `#F1F5F9` | Page headings (`h1`–`h6`), section titles, high-emphasis labels |
| `nova-text` | Body Text | `#6C757D` | `#A7B4C4` | Standard paragraphs, descriptions, secondary content |
| `nova-silver` | Muted / Subtle Neutral | `#A7B4C4` | `#A7B4C4` | Muted metadata, subtle icons, dividers, supporting labels |

## Surface & Border Colors

| Token | Role | Light Mode | Dark Mode | Usage |
| --- | --- | --- | --- | --- |
| `nova-background` | Page Background | `#F8F9FA` | `#101D33` | Global viewport background (`body`) |
| `nova-surface` | Elevated Surface | `#FFFFFF` | `#17263D` | Navbar, footer, modals, elevated containers |
| `nova-card` | Card / Soft Accent Surface | `#EBF2FA` | `#1E304A` | Content cards, callout panels, subtle surface grouping |
| `nova-border` | Border / Divider | `#D0E1F9` | `#30445F` | Card outlines, input borders, section dividers |

## Color Usage Principles

* Use `nova-primary` and `nova-secondary` intentionally for focal actions, navigation states, and technical highlights.
* Maintain clean visual breathing room through `nova-background`, `nova-surface`, and `nova-card`.
* Ensure legible contrast between `nova-title` / `nova-text` and underlying surfaces in both Light and Dark modes.
* Support seamless theme switching using the `.dark` class variant (`@custom-variant dark (&:where(.dark, .dark *));`).

# 🔤 Typography System

Project NOVA pairs geometric modern headings with a highly legible UI sans-serif typeface loaded via Google Fonts.

## Font Families

| Token | Font Family | Weights | Usage |
| --- | --- | --- | --- |
| `--font-heading` | `'Manrope', system-ui, -apple-system, sans-serif` | `600`, `700`, `800` | Headings (`h1`–`h6`), hero titles, section headers |
| `--font-sans` | `'Inter', system-ui, -apple-system, sans-serif` | `400`, `500`, `600` | Body copy, navigation links, buttons, badges, metadata |

## Typography Guidelines

* **Hierarchy:** Headings (`h1`–`h6`) use `--font-heading` (`Manrope`) and `--color-nova-title` to establish clear visual structure.
* **Readability:** Body text defaults to `--font-sans` (`Inter`) and `--color-nova-text` with smooth color transitions (`0.2s ease`) on theme switch.
* **Scannability:** Use concise headings, structured lists, and balanced line lengths for technical articles and project case studies.

# 📐 Shape & Elevation Tokens

| Category | Token | Value | Usage |
| --- | --- | --- | --- |
| Border Radius | `--radius-nova-btn` | `0.375rem` | Primary and secondary buttons, form controls |
| Border Radius | `--radius-nova-card` | `0.5rem` | Cards, panels, content containers |
| Border Radius | `--radius-nova-badge` | `9999px` | Technology tags, status badges, pills |
| Elevation | `--shadow-nova-card` | `0 4px 6px -1px rgba(0, 64, 128, 0.05), 0 2px 4px -2px rgba(0, 64, 128, 0.05)` | Default subtle card elevation |
| Elevation | `--shadow-nova-card-hover` | `0 10px 15px -3px rgba(0, 64, 128, 0.1), 0 4px 6px -4px rgba(0, 64, 128, 0.05)` | Interactive hover elevation for cards |

# 🧩 Design Token Implementation (`src/styles.css`)

Project NOVA implements its visual identity using Tailwind CSS v4 `@theme` design tokens, Flowbite plugin integration, and semantic `.dark` mode overrides:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap');

@import "tailwindcss";
@plugin "flowbite/plugin";
@source "../node_modules/flowbite";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  /* Official Palette (Light Mode default) */
  --color-nova-primary: #101D33;
  --color-nova-primary-hover: #172B49;
  --color-nova-secondary: #1769AA;
  --color-nova-secondary-hover: #12558C;
  --color-nova-title: #343A40;
  --color-nova-text: #6C757D;
  --color-nova-background: #f8f9fa;
  --color-nova-surface: #ffffff;
  --color-nova-card: #ebf2fa;
  --color-nova-border: #d0e1f9;
  --color-nova-silver: #A7B4C4;

  /* Typography */
  --font-heading: 'Manrope', system-ui, -apple-system, sans-serif;
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;

  /* Radius & Shadows */
  --radius-nova-btn: 0.375rem;
  --radius-nova-card: 0.5rem;
  --radius-nova-badge: 9999px;

  --shadow-nova-card:
    0 4px 6px -1px rgba(0, 64, 128, 0.05),
    0 2px 4px -2px rgba(0, 64, 128, 0.05);

  --shadow-nova-card-hover:
    0 10px 15px -3px rgba(0, 64, 128, 0.1),
    0 4px 6px -4px rgba(0, 64, 128, 0.05);
}

/* Semantic Dark Mode Overrides */
.dark {
  --color-nova-primary: #7BADE8;
  --color-nova-primary-hover: #9BC2F2;
  --color-nova-secondary: #38A3D5;
  --color-nova-secondary-hover: #65BDE5;
  --color-nova-title: #F1F5F9;
  --color-nova-text: #A7B4C4;
  --color-nova-background: #101D33;
  --color-nova-surface: #17263D;
  --color-nova-card: #1E304A;
  --color-nova-border: #30445F;
  --color-nova-silver: #A7B4C4;
}
```

# ✅ Visual Identity Status

| Area | Status | Notes |
| --- | --- | --- |
| Color Palette (Light & Dark) | Defined | Implemented via `@theme` and `.dark` semantic overrides in `src/styles.css`. |
| Typography (`Manrope` & `Inter`) | Defined | Configured via Google Fonts and `@layer base` rules. |
| Shape & Elevation Tokens | Defined | Button, card, badge radius and card shadows implemented. |
| Logo & Monogram System | Planned | Formal brand logo and favicon assets to be documented in `03-brand/`. |
| Extended Component Guidelines | In Progress | Will expand as feature sections (`About`, `Portfolio`, `Blog`) are implemented. |
| Accessibility Contrast Audit | Planned | Formal WCAG AA contrast verification across all Light/Dark combinations. |

# 📋 Revision History

| Version | Date | Description | Author |
| --- | --- | --- | --- |
| 1.0 | November 4, 2026 | Initial visual identity foundation document created with base color palette and initial design tokens. | José Carlos Joaquín Vázquez |
| 1.1 | December 9, 2026 | Updated official Light/Dark NOVA color palette, `Manrope` and `Inter` typography system, radius/shadow tokens, and `src/styles.css` implementation. | José Carlos Joaquín Vázquez |

# 🌟 Closing Statement

> *"A strong visual identity gives software engineering work clarity, coherence, and a recognizable professional presence."*
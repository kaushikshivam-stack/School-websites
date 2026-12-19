# DOCUMENT 04: UI/UX DESIGN SPECIFICATION

## Project: EduNova International School

**Document Type:** UI/UX Design Specification (Completed Frontend Handover)  
**Project Name:** EduNova International School  
**Document Number:** 04 of 05  
**Version:** 1.0 (Final Handover Record)  
**Status:** Completed Frontend UI/UX Specification  
**Design Direction:** Option 4 Hybrid Luxury (Editorial Immersive Luxury + Interactive 3D Campus Explorer)  
**Primary Colors:** Midnight Navy (`#10243A`), Royal Navy (`#193B5A`), Champagne Gold (`#C6A15B`), Warm Ivory (`#F8F6F0`)  
**Frontend Framework:** Next.js 15 App Router + React 19 + TypeScript  
**Styling Engine:** Tailwind CSS + shadcn/ui  
**3D & Motion Engine:** Three.js + React Three Fiber + Drei + Framer Motion  
**Approved Baseline Commit:** `d99419a`  

---

> ### Final Documentation Status Statement
> "EduNova International School's completed frontend implementation is documented through Stage 03.3B-03B-02B. All subsequent development is outside the scope of this documentation. The receiving development team has full independence to select its own backend, database, authentication, administration, and integration architecture."

---

# 1. INTRODUCTION

## 1.1 Purpose

This document defines the user interface and user experience design of the completed and approved frontend implementation for EduNova International School.

It records the aesthetic standards, design tokens, typography scales, layout grids, 3D WebGL spatial patterns, and component behaviors delivered through Stage 03.3B-03B-02B.

All unfinished backend architecture, database schemas, authentication systems, and server-side workflows are explicitly excluded from this specification to grant the incoming engineering team complete autonomy.

## 1.2 Design Objective

The primary objective is to create an editorial-grade luxury educational institution website that communicates:

- Academic excellence and international prestige.
- Trust, credibility, and institutional heritage.
- Modern scientific and architectural innovation.
- A welcoming, student-centered campus environment.

The visual direction combines classical institutional dignity with modern interactive 3D spatial exploration, avoiding generic school templates and overly bright children's themes.

## 1.3 Target Users

### Primary Users
- Parents and guardians seeking admissions and school information.
- Prospective students exploring curriculum, facilities, and campus life.
- General visitors, alumni, and community members.

### Engineering & Administrative Users (Incoming Team)
- Developers who will integrate backend services with the completed public routes and staged admin UI primitives.

## 1.4 Design Scope

**Public Website (Completed & Approved)**
- 18 primary public website routes verified at HTTP 200 OK.
- Interactive 3D Campus Explorer with 4 architectural zones, 3 cinematic lighting presets, and 2D Blueprint fallback.
- Sticky navigation header with luxury pill styling, announcement ticker, and responsive mobile drawer.
- 5-step interactive admission application stepper form (demonstration mode).
- Custom luxury 404 navigation recovery page.

**Admin Panel UI Primitives (Staged UI Building Blocks)**
- Reusable administrative UI components in `src/components/admin/`:
  - `admin-sidebar.tsx`: Collapsible navigation sidebar.
  - `admin-topbar.tsx`: Header bar with breadcrumbs and user menu.
  - `dashboard-card.tsx`: Metric cards with trend indicators.
  - `data-table.tsx`: Generic data grid with search, pagination, and action slots.
  - `status-badge.tsx`: Status and role badges.
  - `confirm-dialog.tsx`: Destructive confirmation dialogs.

*Handover Note: Administrative page routing (`/admin/*`), login authentication, and CMS business logic are outside the completed frontend delivery scope and are open for the receiving team's design.*

---

# 2. BRAND IDENTITY & DESIGN DIRECTION

## 2.1 Project Branding

**Brand Name:** EduNova International School  
**Tagline:** Inspiring Excellence. Shaping Tomorrow.  
**Leadership Identity:** Dr. Evelyn Vance (Principal)  
**Brand Personality:**
- Prestigious, academic, and dignified.
- Innovative and scientifically advanced.
- Warm, trustworthy, and student-focused.

## 2.2 Approved Design Direction

**Option 4 Hybrid Luxury:**
- *Concept C (Editorial Immersive Luxury):* Sophisticated serif typography, asymmetric layouts, generous whitespace, and restrained gold metallic accents.
- *Concept B (Interactive 3D Campus Explorer):* Procedural WebGL campus masterplan rendering 4 architectural zones at 60 FPS.
- *Concept A (Cinematic Architectural Framing):* Full-bleed hero visuals, dramatic perspective cards, and high-contrast night atmospheres.

---

# 3. COLOR SYSTEM & TYPOGRAPHY

## 3.1 Primary Brand Colors

| Color Name | HEX Code | Tailwind Token | UI Role |
|---|---|---|---|
| Midnight Navy | `#10243A` | `navy-950` / `navy-900` | Primary brand background, deep luxury containers, high-contrast text |
| Royal Navy | `#193B5A` | `navy-800` | Secondary background, card borders, elevated container surfaces |
| Champagne Gold | `#C6A15B` | `gold-500` / `gold-400` | Premium accents, primary buttons, icons, active borders |
| Warm Ivory | `#F8F6F0` | `ivory` | Main page background, light card surfaces, body text on dark |
| Pure White | `#FFFFFF` | `white` | Clean card backgrounds, crisp headings on dark navy |
| Charcoal | `#252B32` | `charcoal` | Primary body typography on light ivory backgrounds |
| Muted Grey | `#747B84` | `muted` | Captions, secondary labels, metadata |

## 3.2 Typography System

- **Playfair Display (Serif):** Page titles, chapter headings, editorial blockquotes, and luxury metric figures.
- **Manrope (Sans-serif):** Body copy, navigation links, buttons, form inputs, and data tables.
- **Monospace Font Family:** Technical badges, hotkey indicators (`1–4`, `D/G/T`, `B`), coordinates, and telemetry metadata.

---

# 4. HOMEPAGE SECTION ORDER (Chapters I–VI)

The homepage (`src/app/page.tsx`) features a unified 14-section narrative structure:

1. Announcement Ticker
2. Navigation Header (Luxury Pill)
3. Chapter I: Cinematic Architectural Hero
4. Chapter II: Why EduNova Stands Apart (4 Dark Navy + Gold Metric Cards)
5. Chapter III: Welcome to EduNova & Institutional Heritage
6. Chapter IV: Academics & Pedagogical Continuum
7. Chapter V: Principal's Address (Dr. Evelyn Vance)
8. Chapter VI: Interactive 3D Campus Explorer & Spatial Masterplan
9. Architectural Facilities Showcase
10. Distinguished Academic Faculty Preview
11. Campus Life, Arts & Athletics
12. Olympiad Distinctions & Student Achievements
13. Parent & Alumni Testimonials
14. Institutional Circulars, Admissions CTA & Footer

---

# 5. PUBLIC WEBSITE PAGES (18 Verified Routes)

1. Home (`/`)
2. About Us (`/about`)
3. Vision & Mission (`/vision-mission`)
4. Principal's Message (`/principal-message`)
5. Academics (`/academics`)
6. Facilities (`/facilities`)
7. Infrastructure (`/infrastructure`)
8. Faculty Directory (`/faculty`)
9. Admissions Overview (`/admissions`)
10. Photo Gallery (`/gallery`)
11. Events & Calendar (`/events`)
12. Student Achievements (`/achievements`)
13. News & Circulars (`/news`)
14. Contact Us Desk (`/contact`)
15. Apply for Admission (`/apply`)
16. Frequently Asked Questions (`/faq`)
17. Privacy Policy (`/privacy`)
18. Terms & Conditions (`/terms`)
- Custom 404 Navigation Recovery Page (`not-found.tsx`)

---

# 6. ADMISSION APPLICATION FORM UX (5-Step Stepper)

The admission form at `/apply` uses a structured 5-step stepper interface:

- **Step 1: Student Information** (Full name, date of birth, gender, applying grade, academic session, nationality, address).
- **Step 2: Academic Information** (Previous school, last grade attended, previous board/curriculum, achievements).
- **Step 3: Parent / Guardian Details** (Father, mother, emergency contacts, occupations).
- **Step 4: Document Uploads** (Photograph, birth certificate, report cards, address proof, transfer certificate with client validation and memory cleanup).
- **Step 5: Review & Demonstration Submit** (Review summary, declaration checkboxes, interactive demo completion dialog, and pre-fill demo data feature).

*Note: Operates in demonstration mode on the frontend. Backend database persistence is outside the frontend delivery scope.*

---

# 7. ADMIN PANEL UI (COMPLETED FRONTEND PRIMITIVES)

The codebase provides staged administrative UI building blocks in `src/components/admin/`:
- **Sidebar Navigation:** Collapsible layout supporting Overview, Content Management, Admissions, and System settings.
- **Top Bar:** Breadcrumb navigation, notification trigger, and admin user profile menu.
- **Dashboard Cards:** Metric summary cards with value, icon, and trend indicators.
- **Data Grid:** Generic data table component supporting column customization, search filtering, and pagination.
- **Badges & Dialogs:** Standardized status badges and modal confirmation dialogs.

*Handover Note: The creation of `/admin/*` route pages, admin authentication, and CMS business logic are outside the completed frontend delivery scope and will be designed independently by the receiving engineering team.*

---

# END OF DOCUMENT 04

# EduNova International School
## Product Requirements Document (PRD)

**Version:** 1.0 (Completed Frontend Handover)  
**Status:** Completed Frontend Product Specification  
**Project Type:** Single-School Website  
**Platform:** Public School Website + Frontend Admission Stepper + Reusable Admin UI Primitives  
**Market:** India  
**Design Direction:** Option 4 Hybrid Luxury (Editorial Immersive Luxury + Interactive 3D Campus Explorer + Cinematic Architectural Framing)  
**Tagline:** Inspiring Excellence. Shaping Tomorrow.  
**Approved Baseline Commit:** `d99419a`  

---

> ### Final Documentation Status Statement
> "EduNova International School's completed frontend implementation is documented through Stage 03.3B-03B-02B. All subsequent development is outside the scope of this documentation. The receiving development team has full independence to select its own backend, database, authentication, administration, and integration architecture."

---

## 1. Executive Summary

EduNova International School is a luxury, responsive educational institution web application designed to establish a world-class digital identity.

The completed project delivery establishes the complete frontend experience, encompassing:

1. **Public School Website (18 Core Routes):** Comprehensive public web presence showcasing institutional heritage, academic continuum, architectural facilities, distinguished faculty, student life, leadership address, and legal disclosures.
2. **Interactive 3D Campus Explorer:** WebGL spatial masterplan rendering four architectural zones with procedural Three.js geometry, three selectable cinematic lighting presets (Academic Daylight, Golden Hour, Twilight Prestige), and an accessible dual-mode 2D Blueprint fallback.
3. **5-Step Interactive Admission Stepper UI:** Multi-stage frontend application form with real-time validation, postal code formatting, and browser memory cleanup (operating in demonstration mode).
4. **Admin UI Component Primitives:** Reusable administrative interface components (sidebar, topbar, metric cards, paginated data tables, status badges, confirmation modals) staged for future route integration.

**Product Objective:** Deliver an editorial-grade, accessible, and performant frontend experience that builds parental trust, communicates institutional prestige, and provides a polished foundation for future system integration.

## 2. Product Vision

"To create a premium digital experience that reflects educational excellence, builds parental trust, and makes school information and admissions easily accessible across modern devices."

### Key Objectives Achieved
- Created a memorable, prestigious first impression through cinematic architectural framing.
- Established a cohesive luxury identity using Midnight Navy, Champagne Gold, and Warm Ivory.
- Provided spatial understanding of campus facilities via an interactive 3D WebGL explorer.
- Delivered an intuitive 5-step admission application workflow on the frontend.
- Ensured universal accessibility with full keyboard navigation and 2D blueprint fallback.
- Sustained 60 FPS desktop / 55–60 FPS mobile performance with zero horizontal overflow across all viewports.

## 3. Target Audience

| Audience | Completed Frontend Capabilities |
|---|---|
| Parents & Guardians | School information, curriculum exploration, 3D campus walk-through, 5-step admission form |
| Prospective Students | Academics, sports and creative infrastructure, campus life, student achievements |
| General Visitors | Institutional identity, admissions desk contact, circulars, FAQs, location details |
| Administrative Team | Staged UI primitives (sidebar, topbar, data tables, metrics cards) ready for future integration |

## 4. Product Scope

### Module A: Public Website (Completed & Approved)

18 verified public routes:

1. `/`: Homepage (Chapters I–VI with 3D Explorer)
2. `/about`: Institutional Heritage & Governance
3. `/academics`: Curricular Pathways & Scholarship
4. `/achievements`: Awards & Olympiad Distinctions
5. `/admissions`: Admissions Criteria & Procedure
6. `/apply`: 5-Step Interactive Admission Application
7. `/contact`: Campus Admissions Desk & Inquiry Form
8. `/events`: Collegiate Calendar & Symposiums
9. `/facilities`: Architectural Campus Facilities
10. `/faculty`: Distinguished Academic Faculty Directory
11. `/faq`: Frequently Asked Questions
12. `/gallery`: Campus Life & Architecture Gallery
13. `/infrastructure`: Detailed Spatial Infrastructure
14. `/news`: Institutional Press & Gazette
15. `/principal-message`: Leadership Address (Dr. Evelyn Vance)
16. `/privacy`: Data Privacy & Protection Policy
17. `/terms`: Terms of Institutional Service
18. `/vision-mission`: Vision, Mission & Core Values

Supporting Route:
- Custom 404 (`not-found.tsx`): Luxury-styled navigation recovery page.

### Module B: Admin Panel UI Primitives (Staged UI Building Blocks)

The frontend provides reusable UI building blocks in `src/components/admin/`:
- Collapsible navigation sidebar (`admin-sidebar.tsx`).
- Top navigation bar with breadcrumbs and user menu (`admin-topbar.tsx`).
- KPI metric summary cards with trend indicators (`dashboard-card.tsx`).
- Reusable data table with search, pagination, and action slots (`data-table.tsx`).
- Status and role badges (`status-badge.tsx`).
- Destructive action confirmation dialogs (`confirm-dialog.tsx`).

*Handover Note: The creation of `/admin/*` route pages, authentication mechanisms, and CMS business logic is outside the completed frontend scope and is open for the receiving team's design.*

### Module C: Admission Management (Frontend Stepper Form)

- 5-step interactive admission application form at `/apply`:
  - Step 1: Student Information (Name, DOB, gender, grade, nationality, residential address)
  - Step 2: Academic Information (Previous school, grade, board, achievements)
  - Step 3: Parent / Guardian Details (Father, mother, emergency contact, occupations)
  - Step 4: Document Upload UI (Student photo, birth certificate, report card, address proof, TC)
  - Step 5: Review, Declaration & Demonstration Submission
- Client-side validation enforcing required fields, postal code regex, phone patterns, and grade-dependent rules.
- Local browser memory cleanup (`URL.revokeObjectURL`) on component unmount.
- Interactive demonstration mode banner and pre-fill demo data feature for testing.

*Handover Note: Database persistence, server-side reference generation, private cloud file storage, and administrative application review workflows are outside the completed frontend scope.*

## 5. Brand Identity

### Design Direction
Option 4 Hybrid Luxury (Editorial Immersive Luxury + Interactive 3D Campus Explorer + Cinematic Architectural Framing).

### Color Palette

| Color | Hex | Role |
|---|---|---|
| Midnight Navy | `#10243A` | Primary background, deep luxury containers, high-contrast text |
| Royal Navy | `#193B5A` | Secondary background, card borders, elevated surfaces |
| Champagne Gold | `#C6A15B` | Accent highlights, key buttons, icons, borders, active states |
| Warm Ivory | `#F8F6F0` | Primary page background, light card surfaces, body text on dark |
| White | `#FFFFFF` | Card backgrounds, crisp headings on dark navy |
| Charcoal | `#252B32` | Primary body typography on light ivory backgrounds |
| Muted Grey | `#747B84` | Captions, secondary labels, metadata |

### Typography
- Headings: Playfair Display (Serif, elegant, dignified)
- Body: Manrope (Sans-serif, clean, modern, highly legible)
- Technical Badges & Hotkeys: Monospace font family

### Design Principles
- Premium editorial layout with generous whitespace.
- Restrained gold accents avoiding gaudy or gaming aesthetics.
- Asymmetrical luxury cards with subtle perspective and metallic borders.
- Smooth animations and lerp transitions honoring `prefers-reduced-motion`.
- Verified zero horizontal overflow across 320px to 1440px viewports.

## 6. Homepage Sections (Chapters I–VI)

The homepage (`src/app/page.tsx`) features 14 cohesive narrative sections:

1. **Chapter I:** Hero Section (Cinematic architectural imagery with editorial overlay & floating CTAs).
2. **Chapter II:** Highlights Section ("Why EduNova Stands Apart" with 4 dark navy + gold editorial metric cards).
3. **Chapter III:** Welcome & Institutional Legacy.
4. **Chapter IV:** Academics & Pedagogical Continuum (Pre-Primary through Senior Secondary).
5. **Chapter V:** Principal's Address (Dr. Evelyn Vance).
6. **Chapter VI:** Interactive 3D Campus Explorer & Spatial Masterplan:
   - Procedural WebGL scene with 4 architectural zones.
   - 3 selectable lighting presets (Academic Daylight, Golden Hour, Twilight Prestige).
   - Synchronized slide-in editorial drawer for zone details.
   - Single-row navigation HUD with 2D Blueprint toggle (`B` hotkey).
   - Bottom hotspot dock with 5 buttons (Rotunda, STEM, Wings, Dome, Reset) $\ge 44 \times 44\text{px}$.
   - High-contrast 2D Blueprint accessible alternative.
7. Facilities & Infrastructure Showcase.
8. Distinguished Faculty Preview.
9. Student Life, Arts & Athletics.
10. Achievements & Academic Olympiad Honors.
11. Photo & Campus Life Gallery Preview.
12. Institutional Press, News & Circulars.
13. Parent & Alumni Testimonials.
14. Admissions Call to Action & Footer.

## 7. Public Website Requirements (Completed)

All 18 public routes are completed and verified at HTTP 200 OK:
- Global Navigation: Sticky header with luxury pill styling, desktop dropdowns, and responsive mobile sheet drawer.
- Announcement Bar: High-contrast circulars ticker at top of page.
- Single Principal Identity: Unified references to Dr. Evelyn Vance throughout all pages and components.
- Contact Desk: Address, interactive contact form UI, phone numbers, email, and location information.
- Legal Pages: Fully drafted Privacy Policy and Terms of Service.

## 8. Admin Panel UI (Completed Frontend Primitives)

The frontend provides staged administrative UI primitives in `src/components/admin/`:
- Navigation: Collapsible sidebar supporting Overview, Content Management, Admissions, and System settings.
- Header: Topbar with breadcrumb navigation and admin profile menu.
- Analytics: Metric cards with trend indicators.
- Data Presentation: Generic data table with search filtering and pagination controls.
- Status Indicators: Role and application status badges.
- Confirmation: Modal confirmation dialogs for destructive actions.

*All administrative backend routes, authentication flows, and CMS functionality are outside the scope of this frontend delivery.*

## 9. Admission Management (Completed Frontend Stepper)

- Public Form: 5-step interactive stepper at `/apply` covering Student, Academic, Parent, Documents, and Declaration.
- Validation: Client-side Zod and React Hook Form validation enforcing required fields and formatting rules.
- Local Demonstration: Operates in demonstration mode with clear disclaimers, test data pre-fill, and safe object URL lifecycle management.

*Server-side application persistence, reference number generation, and review workflows are outside the scope of this frontend delivery.*

## 10. Technical Stack of Completed Frontend

| Layer | Implemented Technology | Status |
|---|---|---|
| Framework | Next.js 15 (App Router) | Complete |
| Library | React 19 | Complete |
| Language | TypeScript 5.7 | Complete |
| Styling | Tailwind CSS 3.4 | Complete |
| UI Primitives | shadcn/ui | Complete |
| 3D Graphics | Three.js + React Three Fiber + Drei | Complete |
| Animation | Framer Motion 12 | Complete |
| Icons | Lucide React | Complete |
| PDF Compilation | pdf-lib | Complete |

*Backend, database, authentication, and storage technologies are outside the scope of this frontend delivery. The incoming development team has full independence to select its own stack.*

## 11. Security and Privacy (Frontend Best Practices)

- Zero Client Secrets: No API keys, database credentials, or private secrets are bundled into client assets.
- Safe Memory Lifecycle: Document upload previews explicitly revoke object URLs (`URL.revokeObjectURL`) on unmount.
- Demonstration Notice: Public forms prominently display notices that information is not stored or transmitted in demonstration mode.
- Input Sanitization: Form fields enforce regex patterns for postal codes, phone numbers, and email formats.

## 12. Non-Functional Requirements (Verified)

### Performance & WebGL Benchmarks
- Frame Rate: Locked at 60.0 FPS on desktop; 55–60 FPS on mobile devices.
- External 3D Downloads: Strictly 0 KB (100% procedural geometry).
- Draw Calls: 14–18 draw calls per frame (material batching).
- Scene Triangles: ~18,400 triangles (lightweight, high fidelity).
- Memory Footprint: ~4 MB heap usage with zero leaks.

### Universal Accessibility (WCAG 2.1 AA)
- Touch Targets: Every interactive button strictly meets $\ge 44 \times 44\text{px}$ across all viewports.
- Screen Readers: ARIA radiogroup semantics on atmosphere controls; `aria-live="polite"` screen-reader announcer for lighting changes.
- Keyboard Navigation: Hotkeys `1–4` (zones), `0`/`R` (reset), `D`/`G`/`T` (lighting), `B` (2D blueprint toggle), and `Esc` (close drawer).
- Reduced Motion: Honors `prefers-reduced-motion` by snapping lighting transitions and disabling canvas orbit animation.

### Multi-Breakpoint Responsiveness
- Verified **0px horizontal overflow** (`ScrollWidth === ClientWidth`) across:
  - 1440px (Desktop Large)
  - 1024px (Tablet Landscape)
  - 768px (Tablet Portrait)
  - 390px (Mobile Standard)
  - 320px (Mobile Ultra-Narrow)

## 13. Completed Acceptance Criteria

- [x] All 18 public pages render cleanly and return HTTP 200 OK.
- [x] Homepage narrative flows from Chapter I through Chapter VI with 3D explorer.
- [x] Interactive 3D Campus Explorer operates at 60 FPS with 4 zones, 3 lighting presets, and 2D fallback.
- [x] 5-step admission application form is fully functional on frontend with client validation.
- [x] Staged admin UI primitives (sidebar, topbar, tables, cards, dialogs) built and verified.
- [x] Zero TypeScript errors (`npx tsc --noEmit` clean).
- [x] Zero ESLint warnings or errors (`npm run lint` clean).
- [x] Production build compiles cleanly (`npm run build`).

## 14. Handover Deliverables

1. Production-ready Next.js 15 frontend application codebase.
2. 18 complete public website pages.
3. Interactive 3D Campus Explorer with Three.js/R3F procedural geometry and lighting system.
4. 5-step admission stepper UI with client-side validation and demonstration workflow.
5. Reusable administrative UI component primitives in `src/components/admin/`.
6. Staged reference client wrappers in `src/lib/supabase/`.
7. Comprehensive 10-page executive review PDF (`EduNova_Stage_03_3B_03B_02_Cinematic_Lighting_Review.pdf`).
8. Historical completed development documentation.

---

# END OF DOCUMENT 01

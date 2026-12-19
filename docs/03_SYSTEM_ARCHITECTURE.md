# DOCUMENT 03: SYSTEM ARCHITECTURE (COMPLETED FRONTEND IMPLEMENTATION)

## Project: EduNova International School Website

**Document Type:** Technical System Architecture (Frontend Handover)  
**Document Number:** 03 of 05  
**Version:** 1.0 (Final Handover Record)  
**Status:** Completed Frontend Architecture Specification  
**Approved Baseline Commit:** `d99419a`  
**Frontend Framework:** Next.js 15 (App Router) + React 19 + TypeScript  
**Styling & UI Library:** Tailwind CSS + shadcn/ui  
**3D & Motion Engine:** Three.js + React Three Fiber + Drei + Framer Motion  
**State Architecture:** React Hooks (`useState`, `useEffect`, `useRef`, `useFrame`) + URL Params  

---

> ### Final Documentation Status Statement
> "EduNova International School's completed frontend implementation is documented through Stage 03.3B-03B-02B. All subsequent development is outside the scope of this documentation. The receiving development team has full independence to select its own backend, database, authentication, administration, and integration architecture."

---

# 1. INTRODUCTION

## 1.1 Purpose

This document specifies the technical architecture of the completed and approved frontend implementation for EduNova International School.

It documents the component hierarchy, rendering patterns, 3D WebGL engine integration, design system tokens, responsive layout framework, and existing client scaffolding delivered through Stage 03.3B-03B-02B.

All unfinished backend architecture, database schemas, authentication systems, and server-side workflows are explicitly excluded from this specification to grant the incoming engineering team complete autonomy.

## 1.2 Architecture Principles of the Implemented Frontend

1. **Editorial Luxury Presentation:** High-aesthetic typographic pairings (Playfair Display + Manrope) and an institutional palette (Midnight Navy `#10243A`, Champagne Gold `#C6A15B`, Warm Ivory `#F8F6F0`).
2. **Zero External 3D Overhead:** The 3D Campus Explorer is built with 100% procedural Three.js geometry, requiring 0 KB of external 3D model or texture downloads.
3. **Dual-Mode Universal Accessibility:** Full keyboard navigation (hotkeys `1–4`, `0/R`, `D/G/T`, `B`), ARIA live regions, $\ge 44 \times 44\text{px}$ touch targets, and a high-contrast 2D Blueprint fallback for devices or users preferring 2D views.
4. **Strict Responsive Zero-Overflow:** Verified zero horizontal scrolling (`ScrollWidth === ClientWidth`) across all target breakpoints from 320px ultra-narrow to 1440px desktop.
5. **Clean Modular Component Boundaries:** Strict separation between public pages, Three.js spatial components, shared layouts, admission stepper forms, and reusable admin UI primitives.

---

# 2. IMPLEMENTED SYSTEM ARCHITECTURE

## 2.1 High-Level Architecture Diagram

```text
                                WEBSITE VISITORS
                                       │
                                       ▼
                             Modern Web Browser
                       (Chrome, Safari, Firefox, Edge)
                                       │
                                       ▼
        ┌─────────────────────────────────────────────────────────────┐
        │            NEXT.JS 15 APP ROUTER APPLICATION                │
        │                  (TypeScript + React 19)                    │
        ├─────────────────────────────────────────────────────────────┤
        │                                                             │
        │   ┌─────────────────────────────────────────────────────┐   │
        │   │          PUBLIC WEBSITE (18 CORE ROUTES)            │   │
        │   │                                                     │   │
        │   │   • Home (Chapters I–VI)    • Academics             │   │
        │   │   • About Us                • Infrastructure        │   │
        │   │   • Vision & Mission        • Facilities            │   │
        │   │   • Principal's Message     • Faculty               │   │
        │   │   • Admissions Overview     • Photo Gallery         │   │
        │   │   • Apply (5-Step Form)     • News & Circulars      │   │
        │   │   • Contact Us              • Events & Calendar     │   │
        │   │   • Student Achievements    • Frequently Asked Qs   │   │
        │   │   • Privacy Policy          • Terms & Conditions    │   │
        │   └─────────────────────────────────────────────────────┘   │
        │                              │                              │
        │        ┌─────────────────────┼─────────────────────┐        │
        │        ▼                     ▼                     ▼        │
        │  ┌────────────┐       ┌─────────────┐       ┌────────────┐  │
        │  │ INTERACTIVE│       │ 5-STEP FORM │       │ ADMIN UI   │  │
        │  │ 3D CAMPUS  │       │ ADMISSION   │       │ PRIMITIVES │  │
        │  │ EXPLORER   │       │ STEPPER     │       │ (STAGED)   │  │
        │  │            │       │             │       │            │  │
        │  │ • 4 Zones  │       │ • Student   │       │ • Sidebar  │  │
        │  │ • 3 Lights │       │ • Academic  │       │ • Topbar   │  │
        │  │ • 2D Mode  │       │ • Parent    │       │ • Cards    │  │
        │  │ • Dock HUD │       │ • Documents │       │ • Tables   │  │
        │  │ • 60 FPS   │       │ • Demo Mode │       │ • Badges   │  │
        │  └────────────┘       └─────────────┘       └────────────┘  │
        │                              │                              │
        │   ┌──────────────────────────┴──────────────────────────┐   │
        │   │      SHARED DESIGN SYSTEM & UI COMPONENT LAYER      │   │
        │   │  Tailwind CSS • shadcn/ui • Framer Motion Primitives│   │
        │   └─────────────────────────────────────────────────────┘   │
        │                              │                              │
        │   ┌──────────────────────────┴──────────────────────────┐   │
        │   │         REFERENCE CLIENT SCAFFOLDING (STAGED)       │   │
        │   │      src/lib/supabase/ (client, server, admin)      │   │
        │   │  (Incoming team free to retain, modify, or replace) │   │
        │   └─────────────────────────────────────────────────────┘   │
        └─────────────────────────────────────────────────────────────┘
```

## 2.2 Implemented Architectural Layers

### Layer 1: Presentation & Page Routes (`src/app/`)
- **Public Route Group (`src/app/(public)/*`):** 18 routes rendering institutional pages with shared `layout.tsx` (announcement bar, luxury header, navigation drawer, and footer).
- **Homepage (`src/app/page.tsx`):** Structured 14-section narrative presenting Chapter I (Heritage) through Chapter VI (Campus Masterplan).
- **Error Handling:** Custom `not-found.tsx` delivering luxury-styled 404 navigation recovery.

### Layer 2: Interactive 3D Spatial Engine (`src/components/three/`)
- **Canvas Container (`campus-explorer.tsx`):** Coordinates camera state, active zone selections, lighting presets, top telemetry HUD, and bottom hotspot navigation dock.
- **R3F Scene (`campus-scene.tsx`):** Canvas wrapper managing WebGL context lifecycle, fallback handlers, camera orientation, and soft shadow maps.
- **Procedural Architectural Meshes (`campus-buildings.tsx`):**
  - *Zone 01:* Central Knowledge Rotunda (Fluted Doric peristyle colonnade, stepped limestone plinth, lantern cupola).
  - *Zone 02:* Composite STEM & Robotics Pavilion (Modular cantilevered wings, tinted glass curtain walls, solar louvers).
  - *Zone 03:* Academic Learning Wings (Quadrangular cloistered loggia, rhythmic arched apertures, interior courtyard).
  - *Zone 04:* Olympic Aquatics & Athletics Dome (Glulam timber barrel-vault arches, reflection pool, metallic coping).
- **Cinematic Environment & Lighting (`campus-environment.tsx`):**
  - Delta-timed `useFrame` lerp interpolator cross-fading sunlight position, ambient intensity, rim lights, and fog across 900ms.
  - Three selectable presets: *Academic Daylight* (5500K crisp sunlight), *Golden Hour* (low-incident warm amber), *Twilight Prestige* (sapphire sky with 3000K facade uplighting).
- **2D Blueprint Fallback (`campus-fallback.tsx`):** High-contrast accessible architectural zoning cards with zero WebGL overhead.

### Layer 3: Form Interaction & Stepper Layer (`src/components/forms/`)
- **5-Step Application Stepper (`admission-form.tsx`, `admission-stepper.tsx`):**
  - Multi-stage state machine handling Student, Academic, Parent, Documents, and Declaration.
  - Client-side validation enforcing postal codes, phone numbers, email syntax, and grade-based logic.
  - Object URL memory lifecycle management (`URL.revokeObjectURL`) preventing memory leaks during file selection.
  - Demonstration mode banner clearly informing users that records are not persisted to a live backend.

### Layer 4: Admin UI Primitives (`src/components/admin/`)
- Reusable UI building blocks staged for future administrative routes:
  - Collapsible navigation sidebar ([admin-sidebar.tsx](file:///d:/School%20website/src/components/admin/admin-sidebar.tsx)).
  - Top navigation bar with breadcrumbs ([admin-topbar.tsx](file:///d:/School%20website/src/components/admin/admin-topbar.tsx)).
  - Metric summary cards ([dashboard-card.tsx](file:///d:/School%20website/src/components/admin/dashboard-card.tsx)).
  - Paginated data tables with search and status badges ([data-table.tsx](file:///d:/School%20website/src/components/admin/data-table.tsx), [status-badge.tsx](file:///d:/School%20website/src/components/admin/status-badge.tsx)).
  - Destructive confirmation dialogs ([confirm-dialog.tsx](file:///d:/School%20website/src/components/admin/confirm-dialog.tsx)).

---

# 3. TECHNOLOGY STACK OF THE COMPLETED FRONTEND

| Technology | Version | Purpose in Completed System |
| :--- | :--- | :--- |
| **Next.js** | 15.2.0 | Core App Router framework, static page generation, server components |
| **React** | 19.0.0 | Component rendering, hooks, and UI state |
| **TypeScript** | 5.7.3 | Strict type definitions across components, forms, and spatial configurations |
| **Tailwind CSS** | 3.4.17 | Utility-first styling engine configured with EduNova luxury tokens |
| **Three.js** | 0.187.0 | Core WebGL 3D rendering library |
| **React Three Fiber** | 9.8.2 | Declarative React wrapper for Three.js canvas and scene graph |
| **@react-three/drei** | 10.7.9 | Helpers for camera animation, soft shadows, and orbit controls |
| **Framer Motion** | 12.4.7 | Entrance animations, card hover transitions, and drawer slides |
| **Lucide React** | 0.475.0 | High-contrast icon system across navigation, dock, and cards |
| **shadcn/ui** | Latest | Accessible UI component primitives (`button`, `card`, `dialog`, etc.) |

---

# 4. COMPONENT ARCHITECTURE & DIRECTORY STRUCTURE

The production codebase in `src/` is structured as follows:

```text
src/
├── app/
│   ├── (public)/                     # 18 public website routes
│   │   ├── about/page.tsx            # Institutional heritage & governance
│   │   ├── academics/page.tsx        # Curriculum continuum & scholarship
│   │   ├── achievements/page.tsx     # Student awards & olympiad distinctions
│   │   ├── admissions/page.tsx       # Admissions criteria & procedure
│   │   ├── apply/page.tsx            # 5-step interactive admission application
│   │   ├── contact/page.tsx          # Campus admissions desk & inquiry form
│   │   ├── events/page.tsx           # Academic calendar & events
│   │   ├── facilities/page.tsx       # Architectural campus facilities
│   │   ├── faculty/page.tsx          # Distinguished faculty directory
│   │   ├── faq/page.tsx              # Frequently asked questions
│   │   ├── gallery/page.tsx          # Campus life & architecture gallery
│   │   ├── infrastructure/page.tsx   # Detailed spatial infrastructure
│   │   ├── news/page.tsx             # Institutional press & circulars
│   │   ├── principal-message/page.tsx# Leadership address (Dr. Evelyn Vance)
│   │   ├── privacy/page.tsx          # Privacy & data protection disclosure
│   │   ├── terms/page.tsx            # Terms of institutional service
│   │   ├── vision-mission/page.tsx   # Vision, mission & core values
│   │   └── layout.tsx                # Shared public header, nav & footer
│   ├── admin/                        # Staged admin folder (currently .gitkeep)
│   ├── api/                          # Staged api folder (currently .gitkeep)
│   ├── globals.css                   # Global styles & Tailwind layers
│   ├── layout.tsx                    # Root layout & font definitions
│   ├── not-found.tsx                 # Custom luxury 404 page
│   └── page.tsx                      # Homepage (Chapters I–VI with 3D Explorer)
├── components/
│   ├── admin/                        # Reusable admin UI primitives
│   │   ├── admin-sidebar.tsx         # Collapsible admin navigation
│   │   ├── admin-topbar.tsx          # Admin header & user profile menu
│   │   ├── confirm-dialog.tsx        # Modal confirmation dialog
│   │   ├── dashboard-card.tsx        # KPI metrics card with trend indicators
│   │   ├── data-table.tsx            # Generic data grid with search & pagination
│   │   └── status-badge.tsx          # Application & user status badges
│   ├── forms/                        # Form components
│   │   ├── admission-form.tsx        # 5-step interactive admission stepper
│   │   └── admission-stepper.tsx     # Visual progress indicator for application
│   ├── motion/                       # Motion primitives
│   │   └── motion-primitives.tsx     # Framer motion fade & slide wrappers
│   ├── public/                       # Public section components
│   │   ├── home/                     # 14 homepage section components
│   │   │   ├── hero-section.tsx      # Full-screen architectural hero
│   │   │   ├── highlights-section.tsx# Editorial metric cards (dark navy + gold)
│   │   │   ├── infrastructure-section.tsx # 3D Explorer mounting boundary
│   │   │   └── ...                   # Academics, facilities, faculty, etc.
│   │   ├── public-header.tsx         # Sticky navigation with luxury pill styling
│   │   ├── public-footer.tsx         # Institutional multi-column footer
│   │   ├── mobile-nav.tsx            # Full-screen mobile navigation drawer
│   │   └── announcement-bar.tsx      # Top ticker for school circulars
│   ├── shared/                       # Shared UI components
│   │   ├── page-hero.tsx             # Editorial page header with breadcrumbs
│   │   ├── breadcrumb.tsx            # Navigation trail
│   │   ├── content-container.tsx     # Responsive max-width wrapper
│   │   └── section-heading.tsx       # Standardized Playfair section titles
│   ├── three/                        # 3D Campus Explorer spatial engine
│   │   ├── campus-explorer.tsx       # State manager for camera, zones & HUD
│   │   ├── campus-scene.tsx          # Three.js canvas & WebGL lifecycle
│   │   ├── campus-buildings.tsx      # Procedural geometry for 4 zones
│   │   ├── campus-environment.tsx    # Cinematic lighting & 3 atmosphere presets
│   │   ├── campus-camera-controller.tsx # Interpolated camera navigation
│   │   ├── campus-hotspots.tsx       # Interactive 3D beacons with HTML labels
│   │   ├── campus-fallback.tsx       # 2D Blueprint accessible alternative
│   │   └── campus-loading.tsx        # Blueprint loading skeleton
│   └── ui/                           # Base UI primitives (shadcn/ui customized)
│       ├── button.tsx, card.tsx, input.tsx, select.tsx, textarea.tsx, badge.tsx
│       └── luxury-cards.tsx          # Asymmetric editorial card variants
├── lib/
│   ├── supabase/                     # Reference client scaffolding (staged)
│   │   ├── client.ts                 # Browser client stub
│   │   ├── server.ts                 # Server Component client stub
│   │   └── admin.ts                  # Privileged admin client stub
│   ├── three/                        # 3D configuration & constants
│   │   ├── campus-config.ts          # Camera coordinates & lighting presets
│   │   ├── campus-zones.ts           # Architectural metadata for 4 zones
│   │   └── device-capabilities.ts    # Hardware tier detection & DPR tuning
│   └── utils.ts                      # Class variance & Tailwind merge helpers
└── types/
    └── admission.ts                  # Data interfaces for 5-step admission form
```

---

# 5. REFERENCE CLIENT CONFIGURATION (STAGED)

The codebase includes baseline client scaffolding in `src/lib/supabase/` and configuration template `.env.example`:

- `src/lib/supabase/client.ts`: Instantiates a browser client using `@supabase/ssr`.
- `src/lib/supabase/server.ts`: Server Component helper configuring cookie store access.
- `src/lib/supabase/admin.ts`: Privileged client wrapper protected with server-only execution assertions.

### Handover Clarification:
These files exist solely as non-blocking reference scaffolding. The receiving development team is under **no obligation** to use Supabase, PostgreSQL, or these specific clients. The incoming team has full independence to retain, modify, or replace these files with any backend or database SDK of its choosing.

---

# 6. HANDOVER BOUNDARY & OUT-OF-SCOPE SPECIFICATIONS

To ensure the incoming development team is unencumbered by unverified future designs, the following areas are formally declared **outside the scope** of this frontend delivery:

1. **Database Schema:** No specific database engine, table design, primary key strategy, foreign key constraint, or index structure is mandated.
2. **Backend Architecture:** No specific backend technology, Server Action pattern, REST/GraphQL endpoint list, or microservice architecture is mandated.
3. **Authentication:** No specific auth provider, session cookie mechanism, or multi-role permission hierarchy is mandated.
4. **Storage Architecture:** No specific cloud storage bucket configuration or signed URL generation strategy is mandated.
5. **Admin Routing:** The creation and routing of `/admin/*` pages is open for the incoming team's implementation.

---

# END OF DOCUMENT 03

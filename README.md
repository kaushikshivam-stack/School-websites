# EduNova International School

> **Tagline:** Inspiring Excellence. Shaping Tomorrow.  
> **Platform:** Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Supabase

EduNova International School is a premium, single-school web application designed to establish an elite digital presence. The system comprises three interconnected modules:
1. **Public Website:** 15 core editorial pages with an 18-section cinematic homepage.
2. **Secure Admin Panel:** Role-based Content Management System (Super Admin, Content Editor, Admission Staff).
3. **Admission Management System:** Multi-step application workflow, secure document repository, unique application reference generator, and administrative lifecycle review.

---

## Technical Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Luxury International: Midnight Navy, Royal Navy, Champagne Gold, Warm Ivory)
- **UI Components:** shadcn/ui primitives + Lucide Icons
- **Animation:** Framer Motion
- **Backend & Database:** Supabase (PostgreSQL, Auth, Storage, Row Level Security)
- **Validation:** Zod

---

## Approved Project Documentation

The architecture and design follow 5 foundational project documents located in [`docs/`](./docs/):
- [`01_PRD.md`](./docs/01_PRD.md): Product Requirements Document
- [`02_SRS.md`](./docs/02_SRS.md): Software Requirements Specification
- [`03_SYSTEM_ARCHITECTURE.md`](./docs/03_SYSTEM_ARCHITECTURE.md): System Architecture & Database Design
- [`04_UI_UX_SPECIFICATION.md`](./docs/04_UI_UX_SPECIFICATION.md): UI/UX Design Specification
- [`05_DEVELOPMENT_ROADMAP.md`](./docs/05_DEVELOPMENT_ROADMAP.md): Development Plan & Implementation Roadmap

---

## Project Structure

```text
├── docs/                 # Approved Project Specifications (01-05)
├── public/               # Static assets (images, icons, fonts, videos)
├── src/
│   ├── app/
│   │   ├── (public)/     # Public school pages
│   │   ├── admin/        # Protected admin portal
│   │   ├── api/          # Route handlers
│   │   ├── globals.css   # Theme variables & typography
│   │   └── layout.tsx    # Root layout with Playfair Display & Manrope
│   ├── components/
│   │   ├── ui/           # shadcn/ui primitives
│   │   ├── public/       # Public website sections & navigation
│   │   ├── admin/        # Admin panel components
│   │   ├── forms/        # Form components
│   │   └── shared/       # Shared utility UI components
│   ├── lib/
│   │   ├── supabase/     # Client, Server, and Admin Supabase clients
│   │   ├── validations/  # Zod validation schemas
│   │   └── utils.ts      # Class merging utility (cn)
│   ├── services/         # Data access layer
│   ├── actions/          # Next.js Server Actions
│   └── types/            # TypeScript interfaces
├── supabase/
│   └── migrations/       # SQL migrations
├── components.json       # shadcn/ui configuration
├── tailwind.config.ts    # Luxury design tokens
└── package.json
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and set your Supabase credentials:
```bash
cp .env.example .env.local
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Phase 01 Status

- [x] Next.js 15 App Router & TypeScript initialized
- [x] Tailwind CSS configured with Luxury International tokens
- [x] Lucide React, Framer Motion, and shadcn/ui configured
- [x] Approved folder structure established
- [x] Supabase client layer foundation prepared (`client.ts`, `server.ts`, `admin.ts`)
- [x] `.env.example` created
- [x] `.gitignore` configured to safeguard secrets
- [x] README created
- [x] Quality checks (TypeScript & Production Build) verified

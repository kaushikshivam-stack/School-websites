# DOCUMENT 02: SOFTWARE REQUIREMENTS SPECIFICATION (SRS)

## Project: EduNova International School Website

**Document Type:** Software Requirements Specification (SRS) - Completed Frontend Handover  
**Project Name:** EduNova International School  
**Document Number:** 02 of 05  
**Version:** 1.0 (Final Handover Record)  
**Status:** Completed Frontend Software Requirements Specification  
**Approved Baseline Commit:** `d99419a`  
**Platform:** Web Application (Frontend Handover)  
**Target Market:** India  
**Language:** English  
**Frontend Architecture:** Next.js 15 (App Router) + React 19 + TypeScript  
**Design Direction:** Option 4 Hybrid Luxury (Editorial Luxury + 3D Campus Explorer)  

---

> ### Final Documentation Status Statement
> "EduNova International School's completed frontend implementation is documented through Stage 03.3B-03B-02B. All subsequent development is outside the scope of this documentation. The receiving development team has full independence to select its own backend, database, authentication, administration, and integration architecture."

---

# 1. INTRODUCTION

## 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional, aesthetic, accessibility, and performance requirements of the completed and approved frontend implementation for the EduNova International School website.

It specifies the system behavior, user interactions, 18 public website routes, interactive 3D Campus Explorer, 5-step admission application stepper, and staged administrative UI primitives delivered through Stage 03.3B-03B-02B.

All unfinished backend architecture, database schemas, authentication systems, and server-side workflows are explicitly excluded from this specification to grant the incoming engineering team complete autonomy.

## 1.2 Project Overview

EduNova International School is a luxury educational institution web application designed with the approved Option 4 Hybrid Luxury creative direction.

The completed frontend platform provides:

1. A complete, responsive, 18-route public school website.
2. An interactive 3D Campus Explorer with procedural WebGL geometry, 3 selectable lighting presets, and an accessible 2D Blueprint fallback.
3. A 5-step interactive admission application stepper form (operating in demonstration mode).
4. Staged administrative UI component primitives (sidebar, topbar, metric cards, data tables, badges, dialogs) ready for future integration.

## 1.3 Project Scope & Handover Boundary

The completed frontend scope includes:

- One Next.js 15 App Router web application.
- 18 public routes verified at HTTP 200 OK.
- Reusable UI component library (shadcn/ui + Tailwind CSS).
- Interactive Three.js/R3F WebGL spatial campus explorer.
- 5-step admission stepper with client-side validation.
- Reusable admin UI primitives in `src/components/admin/`.
- Reference client scaffolding in `src/lib/supabase/`.

The following areas are outside the completed frontend delivery scope:
- Backend web server architecture and APIs.
- Database provisioning, schema design, and migrations.
- User authentication, session management, and Role-Based Access Control (RBAC).
- Administrative panel route pages (`/admin/*`) and CMS functionality.
- Server-side admission application persistence, reference generation, and document storage.

## 1.4 Target Users (Frontend Interaction)

**A. Public Visitors & Parents**  
Parents, guardians, prospective students, and visitors who explore school information, curriculum, facilities, news, events, and the 3D campus masterplan.

**B. Admission Applicants**  
Parents or guardians who complete the 5-step online admission application form.

**C. Administrative Engineering Team (Incoming Team)**  
Engineers who will build the backend, database, authentication, and administrative routes utilizing the staged UI primitives.

---

# 2. TECHNOLOGY STACK OF THE COMPLETED FRONTEND

| Layer | Implemented Technology | Status |
|---|---|---|
| Frontend Framework | Next.js 15 (App Router) | Complete |
| Component Library | React 19 | Complete |
| Programming Language | TypeScript 5.7 | Complete |
| Styling Engine | Tailwind CSS 3.4 | Complete |
| UI Primitives | shadcn/ui | Complete |
| 3D WebGL Engine | Three.js + React Three Fiber + Drei | Complete |
| Animation Engine | Framer Motion 12 | Complete |
| Icons | Lucide React | Complete |
| Form Validation | Zod + React Hook Form | Complete (Client-side) |
| PDF Compilation | pdf-lib | Complete |

*Backend, database, authentication, and cloud storage technologies are outside the scope of this frontend delivery. The incoming development team has full independence to select its own technology stack.*

---

# 3. SYSTEM OVERVIEW

## 3.1 Public Website (Completed)
The public website provides 18 verified routes featuring full institutional storytelling, academic programs, 3D spatial facilities, faculty profiles, photo galleries, collegiate events, circulars, and leadership messages. No login is required to browse public pages.

## 3.2 Admin Panel UI Primitives (Staged)
Reusable administrative UI components are implemented in `src/components/admin/` (sidebar, topbar, metric cards, data tables, status badges, confirmation dialogs). Administrative route pages (`src/app/admin/*`) are currently staged with `.gitkeep` for future implementation.

## 3.3 Admission Management System (Frontend Stepper)
The public admission application is implemented as an interactive 5-step stepper at `/apply` with comprehensive client-side validation, document upload slots, and demonstration mode. Backend persistence and admin processing are outside the completed frontend scope.

---

# 4. PUBLIC WEBSITE REQUIREMENTS

## 4.1 Global Website Requirements

All public pages must share a consistent design system.

The following components should be available across the website:

- Announcement bar.
- Main navigation header.
- School logo.
- Desktop navigation menu.
- Mobile navigation menu.
- Dropdown navigation.
- Breadcrumb navigation where appropriate.
- Footer.
- Contact information.
- Social media links.
- Admission call-to-action.
- Back-to-top control.
- Responsive layouts.

The header and footer should be managed through reusable components.

The website must be responsive across desktop, tablet, and mobile devices.

## 4.2 Home Page

**Route:** `/`

The home page will serve as the primary landing page.

Required sections:

1. Announcement bar.
2. Premium navigation header.
3. Full-screen cinematic hero section.
4. Welcome to Our School.
5. School highlights.
6. Principal's Message.
7. Why Choose Us.
8. Academic Programs.
9. Facilities.
10. Infrastructure.
11. Campus Gallery.
12. Events and Activities.
13. Achievements.
14. Parent Testimonials.
15. News and Notices.
16. Admission call-to-action.
17. Contact information.
18. Footer.

### Hero Section Requirements

The hero section must contain:

- Full-screen campus image or background video.
- School name.
- School tagline.
- Main heading.
- Short supporting description.
- Apply for Admission button.
- Explore Our School button.

The hero media must be optimized for performance.

If a background video is unavailable or cannot load, a fallback image must be displayed.

### School Highlights

The highlights section may display:

- Years of educational experience.
- Academic programs.
- Student development focus.
- Campus facilities.

All statistics and claims must be editable and must not be fabricated as real achievements.

## 4.3 About Us Page

**Route:** `/about`

The page must contain:

- School introduction.
- School background.
- Educational philosophy.
- School objectives.
- Learning environment.
- Campus introduction.
- Supporting images.

Content should be editable through the admin panel.

## 4.4 Vision & Mission Page

**Route:** `/vision-mission`

The page must display:

- School vision.
- School mission.
- Core values.
- Educational philosophy.
- Student development goals.

## 4.5 Principal's Message Page

**Route:** `/principal-message`

The page must contain:

- Principal's photograph.
- Principal's name.
- Designation.
- Welcome message.
- Educational philosophy.
- Closing message.

All content must be manageable through the admin panel.

Any fictional principal identity or message used in the demo must be clearly treated as placeholder content.

## 4.6 Academics Page

**Route:** `/academics`

The page must display:

- Academic overview.
- Educational approach.
- Learning methodology.
- School levels.
- Curriculum information.
- Teaching approach.
- Academic highlights.

The demo may use Nursery to Class XII and CBSE-inspired curriculum presentation.

The website must not claim actual CBSE affiliation or recognition without verified authorization.

## 4.7 Facilities Page

**Route:** `/facilities`

The page must display facilities such as:

- Library.
- Science laboratory.
- Computer laboratory.
- Sports facilities.
- Activity rooms.
- Smart classrooms.
- Other school facilities.

Each facility may contain:

- Facility name.
- Description.
- Image.
- Optional category.

## 4.8 Infrastructure Page

**Route:** `/infrastructure`

The page must display:

- Campus overview.
- School building.
- Classrooms.
- Laboratories.
- Sports areas.
- Common areas.
- Campus environment.

Images and descriptions must be editable.

## 4.9 Faculty Page

**Route:** `/faculty`

The page must display faculty profiles.

Each faculty profile may contain:

- Full name.
- Photograph.
- Designation.
- Department or subject.
- Qualification.
- Short biography.
- Display order.
- Publication status.

The admin must be able to add, edit, publish, unpublish, and delete faculty records.

## 4.10 Admissions Page

**Route:** `/admissions`

The page must contain:

- Admission introduction.
- Admission process.
- Eligibility information.
- Required documents.
- Important instructions.
- Frequently asked admission questions.
- Apply for Admission button.
- Contact details for admission enquiries.

All admission information should be editable.

## 4.11 Gallery Page

**Route:** `/gallery`

The gallery must display school photographs in a responsive grid or masonry-style layout.

Required functionality:

- Display published images.
- Display image title or caption.
- Optional category filtering.
- Image preview or lightbox.
- Responsive image layout.

Only published gallery images should be visible publicly.

## 4.12 Events & Activities Page

**Route:** `/events`

The page must display:

- Event title.
- Event image.
- Event date.
- Short description.
- Event category.
- Event details.

Events may have the following statuses:

- Draft.
- Published.
- Archived.

Only published and publicly available events should appear on the public website.

Optional event detail route:

`/events/[slug]`

## 4.13 Achievements Page

**Route:** `/achievements`

The page must display school-related achievements and highlights.

Each achievement may contain:

- Title.
- Description.
- Image.
- Achievement date.
- Category.
- Publication status.

All achievements must be based on verified information before a real production launch.

## 4.14 News & Notices Page

**Route:** `/news`

The page must display:

- News title.
- Short description.
- Featured image, if available.
- Publication date.
- Category.
- Full article content.

Optional detail route:

`/news/[slug]`

Announcements and notices may also be displayed through the homepage announcement section.

## 4.15 Contact Us Page

**Route:** `/contact`

The page must display:

- School address.
- Contact phone number.
- Email address.
- Office timings.
- Map or location embed.
- Social media links.
- Contact enquiry form.

### Contact Form Fields

| Field | Type | Required |
|---|---|---|
| Parent/Visitor Name | Text | Yes |
| Phone Number | Telephone | Yes |
| Email | Email | No |
| Subject | Text | Yes |
| Message | Textarea | Yes |
| Privacy Consent | Checkbox | Yes |

After successful submission:

- Save the enquiry in the database.
- Display a success message.
- Prevent accidental duplicate submissions where practical.
- Make the enquiry available in the admin panel.

## 4.16 Apply for Admission Page

**Route:** `/apply`

This page will contain the multi-step admission application form.

Detailed admission requirements are defined in Section 7.

## 4.17 Supporting Pages

The following supporting pages must be included:

- Privacy Policy: `/privacy`
- Terms & Conditions: `/terms`
- Not Found Page: Custom 404 page.

Privacy and legal content must be reviewed before production use.

---


---

# 5. ADMIN PANEL UI PRIMITIVES (STAGED COMPONENTS)

## 5.1 Overview
The frontend codebase provides staged, reusable administrative UI building blocks in `src/components/admin/` designed in accordance with the Midnight Navy and Champagne Gold luxury aesthetic:

1. **AdminSidebar (`admin-sidebar.tsx`):** Collapsible navigation component with grouping for Overview, Content Management, Admissions, and System settings.
2. **AdminTopbar (`admin-topbar.tsx`):** Administrative header with breadcrumb navigation, notification badge, and admin user menu.
3. **DashboardCard (`dashboard-card.tsx`):** Metric summary card with title, value, icon, and trend indicators.
4. **DataTable (`data-table.tsx`):** Generic data table supporting column configuration, search filtering, pagination controls, and action slots.
5. **StatusBadge (`status-badge.tsx`):** Standardized status badges with luxury color coding.
6. **ConfirmDialog (`confirm-dialog.tsx`):** Accessible modal dialog for confirming destructive administrative actions.

## 5.2 Handover Boundary Note
The creation of administrative route pages (`src/app/admin/*`), administrative authentication, authorization, CMS data mutation, and server actions are outside the completed frontend scope. The receiving engineering team has full independence to design and implement these capabilities.

---

# 6. USER ROLES & AUTHORIZATION (HANDOVER SCOPE)

All user role definitions, Role-Based Access Control (RBAC) models, permission hierarchies, and session management systems are outside the completed frontend scope.

The receiving engineering team is free to architect and implement its own authentication and authorization model.

---

# 7. ADMISSION MANAGEMENT REQUIREMENTS (FRONTEND STEPPER)

## 7.1 Admission Module Overview

The admission module will support two types of submissions:

1. General admission enquiry.
2. Detailed admission application.

Both submission types must be stored securely and made available to authorized staff.

## 7.2 General Admission Enquiry

### Form Fields

| Field | Type | Required |
|---|---|---|
| Parent/Guardian Name | Text | Yes |
| Phone Number | Telephone | Yes |
| Email Address | Email | No |
| Student Name | Text | Yes |
| Class of Interest | Select | Yes |
| Message | Textarea | No |
| Privacy Consent | Checkbox | Yes |

### Functional Requirements

- Validate all required fields.
- Validate phone number format.
- Validate email format when supplied.
- Store the enquiry in the database.
- Display successful submission confirmation.
- Make the enquiry visible in the admin panel.
- Prevent spam and repeated automated submissions.

## 7.3 Detailed Admission Application

The admission application must use a five-step form.

### Step 1: Student Information

Fields:

- Student full name.
- Date of birth.
- Gender, if required by the school's admission process.
- Applying class.
- Academic session.
- Nationality, if required.
- Current address.

### Step 2: Academic Information

Fields:

- Previous school name.
- Previous class.
- Previous academic session.
- Previous board or curriculum, if applicable.
- Previous academic information, where required.

For new Nursery applicants, previous-school information may be optional.

### Step 3: Parent / Guardian Information

Fields:

- Father's name.
- Father's contact number.
- Father's email, if available.
- Mother's name.
- Mother's contact number.
- Mother's email, if available.
- Guardian information, where applicable.
- Residential address.

The form should support an appropriate guardian arrangement without requiring unnecessary information.

### Step 4: Document Upload

Documents may include:

- Student photograph.
- Birth certificate.
- Previous school report card.
- Transfer certificate, if applicable.
- Address proof, if required.
- Other documents requested by the school.

Requirements:

- Validate file extensions.
- Validate MIME type.
- Restrict file size.
- Store documents in private storage.
- Associate uploaded files with the correct application.
- Never expose private document URLs publicly.

### Step 5: Review & Submit

The applicant must be able to:

- Review entered information.
- Review uploaded documents.
- Return to previous steps.
- Correct information.
- Accept privacy and declaration terms.
- Submit the final application.

After successful submission:

- Save the application.
- Generate a unique application reference number.
- Display a confirmation message.
- Display the application reference number.
- Show a submission-success screen.

The applicant must be clearly informed that submission does not guarantee admission.



## 7.4 Handover Scope Note
The completed frontend implements the 5-step application stepper at `/apply` in interactive demonstration mode, including comprehensive client-side validation, document upload slots with memory cleanup (`URL.revokeObjectURL`), and a demo completion confirmation dialog.

All server-side application processing—including database persistence, server-side reference number generation, private document storage, status transition pipelines, internal notes, and administrative review—is outside the completed frontend scope and is open for the receiving development team to design and implement.

---

# 8. BACKEND, DATABASE & AUTHENTICATION ARCHITECTURE (HANDOVER BOUNDARY)

All backend architectures, database schemas, table definitions, storage configurations, authentication systems, Row Level Security policies, and API designs are outside the scope of the completed frontend delivery.

The receiving development team has full independence to design and implement these systems using any technology stack, database engine, or cloud infrastructure of its choosing.

The client wrappers in `src/lib/supabase/` (`client.ts`, `server.ts`, `admin.ts`) and `.env.example` exist solely as reference scaffolding. The incoming team is under no obligation to use Supabase, PostgreSQL, or these specific clients.

---

# 9. VALIDATION REQUIREMENTS

## 9.1 Form Validation (Implemented Client-Side)
All frontend forms validate user input using client-side validation schemas:
- Required field enforcement with contextual error messages.
- Input length boundaries and format constraints.
- Email format validation via regular expressions.
- Phone number pattern validation (10–15 digits).
- Date validity checks (ensuring past birth dates).
- Document file type validation (PDF, JPG, PNG).
- Document file size limits (2MB for photos, 5MB for documents).
- Explicit privacy and declaration consent checkboxes.

*Server-side validation and duplicate submission handling are left to the receiving team's backend implementation.*

---

# 10. NON-FUNCTIONAL REQUIREMENTS (VERIFIED)

## 13.1 Performance

The website must load quickly and provide a smooth user experience.

Performance targets:

- Largest Contentful Paint (LCP): 2.5 seconds or less.
- Interaction to Next Paint (INP): 200 milliseconds or less.
- Cumulative Layout Shift (CLS): 0.1 or less.

These are target thresholds under suitable testing conditions, not guaranteed values for every network and device.

Performance requirements:

- Optimize images.
- Use responsive image sizes.
- Use modern image formats where supported.
- Lazy-load below-the-fold images.
- Avoid unnecessary JavaScript.
- Optimize fonts.
- Avoid excessive animations.
- Optimize database queries.
- Use caching for suitable public content.
- Provide a fallback for hero video.

## 13.2 Responsive Design

The website must support:

- Desktop screens.
- Laptop screens.
- Tablets.
- Mobile phones.

All major sections and forms must remain usable on small screens.

## 13.3 Accessibility

The application should follow WCAG 2.2 AA principles where practical.

Requirements:

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Appropriate color contrast.
- Accessible form labels.
- Useful validation messages.
- Alternative text for meaningful images.
- Accessible mobile navigation.
- Reduced-motion support where appropriate.

## 13.4 SEO

The public website must support:

- Page-specific titles.
- Meta descriptions.
- Semantic HTML structure.
- Open Graph metadata.
- Sitemap.
- Robots.txt.
- Canonical URLs where appropriate.
- Descriptive image alt text.
- Clean URLs.
- Structured data only when accurate and applicable.

Admin pages must not be indexed by search engines.

## 13.5 Browser Compatibility

The website should support recent stable versions of:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari.

The mobile experience should be tested on commonly used Android and iOS browsers.

## 13.6 Reliability

The system should:

- Handle database errors gracefully.
- Handle failed uploads.
- Prevent false success messages.
- Preserve saved data.
- Provide clear loading states.
- Provide empty states.
- Provide error states.
- Prevent accidental destructive actions.

## 13.7 Maintainability

The codebase must:

- Use reusable components.
- Follow a consistent folder structure.
- Use TypeScript.
- Separate UI and business logic.
- Use reusable validation schemas.
- Avoid unnecessary duplication.
- Use environment variables for secrets.
- Maintain clear naming conventions.

---


---

# 11. SECURITY REQUIREMENTS (FRONTEND BEST PRACTICES)

The completed frontend adheres to the following security best practices:

## 11.1 Client-Side Credential Safety
- Zero client-side secrets: No database passwords, service-role keys, or private API credentials exist in browser-accessible code.
- Environment separation: Server-only configuration is restricted to server execution contexts.

## 11.2 Memory Lifecycle Management
- Document upload previews in the admission form explicitly revoke allocated object URLs (`URL.revokeObjectURL`) on component unmount, preventing memory exhaustion.

## 11.3 Input Sanitization & Error Handling
- Form fields enforce regex constraints for phone numbers, email syntax, and postal codes.
- User-facing error messages provide clear, non-technical feedback without leaking implementation details.

## 11.4 Demonstration Data Notice
- The admission form and public pages clearly display demonstration notices acknowledging that information is not persisted or transmitted in the demo environment.

---

# 12. UI/UX FUNCTIONAL REQUIREMENTS (COMPLETED)

## 15.1 Design Identity

The website must follow the Luxury International design direction.

### Color Palette

| Color | Hex Code | Usage |
|---|---|---|
| Midnight Navy | #10243A | Primary backgrounds |
| Royal Navy | #193B5A | Secondary sections |
| Champagne Gold | #C6A15B | Premium accents |
| Warm Ivory | #F8F6F0 | Light backgrounds |
| White | #FFFFFF | Cards and content |
| Charcoal | #252B32 | Main text |
| Muted Grey | #747B84 | Secondary text |

### Typography

- Headings: Playfair Display.
- Body: Manrope.
- Navigation: Manrope Medium.
- Buttons: Manrope SemiBold.

## 15.2 Public Website Experience

The public website should feel:

- Premium.
- Professional.
- Trustworthy.
- Elegant.
- Modern.
- International.

The interface should use:

- Large photography.
- Clean spacing.
- Elegant typography.
- Subtle gold accents.
- Restrained animations.
- Consistent buttons.
- Consistent cards.
- Clear calls to action.

## 15.3 Admin Panel Experience

The admin panel should prioritize usability over visual decoration.

It should include:

- Sidebar navigation.
- Top header.
- Dashboard cards.
- Data tables.
- Search and filters.
- Forms.
- Confirmation dialogs.
- Status badges.
- Loading indicators.
- Empty states.
- Error messages.

The admin panel should remain responsive and usable on tablets and smaller screens.

## 15.4 Form Experience

Forms should provide:

- Clear labels.
- Required field indicators.
- Helpful descriptions.
- Inline validation.
- Loading states.
- Success messages.
- Error messages.
- Confirmation before final submission.

Multi-step admission forms must show the current step and progress.

---


---

# 13. ROUTE STRUCTURE

## 13.1 Public Routes (18 Verified Routes)

| Page | Route | HTTP Status |
|---|---|---|
| Home | `/` | 200 OK |
| About Us | `/about` | 200 OK |
| Vision & Mission | `/vision-mission` | 200 OK |
| Principal's Message | `/principal-message` | 200 OK |
| Academics | `/academics` | 200 OK |
| Facilities | `/facilities` | 200 OK |
| Infrastructure | `/infrastructure` | 200 OK |
| Faculty Directory | `/faculty` | 200 OK |
| Admissions Overview | `/admissions` | 200 OK |
| Photo Gallery | `/gallery` | 200 OK |
| Events & Calendar | `/events` | 200 OK |
| Student Achievements | `/achievements` | 200 OK |
| News & Circulars | `/news` | 200 OK |
| Contact Us Desk | `/contact` | 200 OK |
| Apply for Admission | `/apply` | 200 OK |
| Frequently Asked Questions | `/faq` | 200 OK |
| Privacy Policy | `/privacy` | 200 OK |
| Terms & Conditions | `/terms` | 200 OK |

## 13.2 Admin Routes (Staged)
Directory `src/app/admin/` currently contains `.gitkeep`. Reusable admin UI primitives are provided in `src/components/admin/`. The creation and routing of administrative pages are left to the incoming development team.

---

# 14. ACCEPTANCE CRITERIA (COMPLETED FRONTEND)

## 14.1 Public Website Acceptance (VERIFIED)
- All 18 public pages render cleanly and return HTTP 200 OK.
- Navigation header, dropdown menus, and mobile sheet drawer function smoothly.
- Responsive layouts verified at 1440px, 1024px, 768px, 390px, and 320px with 0px overflow.
- Homepage narrative flows from Chapter I through Chapter VI with 3D explorer.
- All CTA buttons and internal links navigate to active routes.
- Single principal identity (Dr. Evelyn Vance) verified across all pages.

## 14.2 3D Campus Explorer Acceptance (VERIFIED)
- Three.js procedural WebGL canvas renders 4 architectural zones.
- Three selectable lighting presets (Daylight, Golden Hour, Twilight) transition smoothly across 900ms.
- High-contrast 2D Blueprint fallback is accessible via button and `B` keyboard shortcut.
- Navigation dock at 390px displays all 5 buttons completely unclipped with `>= 44x44px` geometry.
- Sustains 60 FPS on desktop and 55–60 FPS on mobile with 0 KB external downloads.

## 14.3 Frontend Code Quality Acceptance (VERIFIED)
- TypeScript compilation: 0 errors (`npx tsc --noEmit`).
- ESLint linting: 0 warnings, 0 errors (`npm run lint`).
- Production build: Clean compilation (`npm run build`).

---

# 15. OUT OF SCOPE

The following features are outside the completed frontend delivery scope:
- Student and parent authentication portals.
- Fee payment processing and payment gateway integration.
- Student attendance, examination, and report card systems.
- Learning Management System (LMS) integrations.
- Production database provisioning, migrations, and RLS policies.
- Administrative panel route pages and CMS backend.

---

# 16. ASSUMPTIONS & DEPENDENCIES

- EduNova International School is a fictional educational institution demonstration.
- Content across pages reflects the approved Option 4 Hybrid Luxury creative direction.
- Fictional leadership identity is established as Dr. Evelyn Vance.
- All campus zones are rendered procedurally without relying on third-party 3D model repositories.
- The receiving engineering team will design and implement the backend, database, and admin systems independently.

---

# 17. TESTING & VERIFICATION SUMMARY

The completed frontend implementation has been verified through automated test suites and browser telemetry:
1. **Public Route Crawl:** All 18 public routes verified at HTTP 200 OK.
2. **5-Breakpoint Overflow Audit:** 0px horizontal overflow measured at 1440px, 1024px, 768px, 390px, and 320px.
3. **Touch Target Verification:** All interactive dock and atmosphere buttons measure `>= 44x44px`.
4. **Lighting Preset Cycling:** Presets cycled 20 consecutive times without dropped frames or context loss.
5. **Review Documentation:** Verified in the approved 10-page executive review PDF (`EduNova_Stage_03_3B_03B_02_Cinematic_Lighting_Review.pdf`).

---

# 18. FINAL HANDOVER DELIVERABLES

1. Complete Next.js 15 App Router frontend application source code.
2. 18 fully responsive, accessible public website routes.
3. Interactive 3D Campus Explorer with procedural geometry and cinematic lighting.
4. 5-step admission application stepper with client-side validation.
5. Reusable admin UI primitives in `src/components/admin/`.
6. Staged reference client wrappers in `src/lib/supabase/`.
7. Approved 10-page executive review PDF.
8. Cleaned project documentation reflecting the completed frontend baseline.

---

# 19. CONCLUSION

This Software Requirements Specification defines the completed frontend implementation for the EduNova International School website.

The frontend foundation is complete, verified, and approved through Stage 03.3B-03B-02B. All subsequent backend, database, authentication, and administrative development is outside the scope of this documentation, giving the receiving development team full autonomy to design and implement these systems.

**END OF DOCUMENT 02 — SOFTWARE REQUIREMENTS SPECIFICATION (SRS)**

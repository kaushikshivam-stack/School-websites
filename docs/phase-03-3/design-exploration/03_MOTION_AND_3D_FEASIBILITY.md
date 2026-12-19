# EduNova International School
## Document 03: Motion Design Language & 3D Campus Feasibility Analysis

**Document Code:** `EDUNOVA-P03.3-TECH-003`  
**Phase:** 03.3 — Premium Frontend Experience Transformation  
**Stage:** 03.3A — Design Exploration Only  
**Technical Focus:** Motion Choreography, Three.js / R3F vs. Spline Feasibility, Asset Budgets, and Accessibility

---

## 1. Motion Design Language & Choreography

A luxury digital experience does not animate every element; it choreographs attention. The proposed motion system for EduNova balances **cinematic elegance** with **snappy responsiveness**, maintaining strict institutional dignity and avoiding gratuitous motion.

### 1.1 Motion Tokens & Easing Curves

| Token Name | Value / Curve | Typical Duration | Use Case |
|---|---|---|---|
| `--ease-luxury` | `cubic-bezier(0.16, 1, 0.3, 1)` | 800ms – 1200ms | Headline reveals, page transitions, camera damping |
| `--ease-tactile` | `cubic-bezier(0.25, 1, 0.5, 1)` | 250ms – 350ms | Button hover, card perspective tilt, dropdowns |
| `--ease-spring` | `spring(1, 80, 15, 0)` | 400ms – 600ms | Navigation drawer, modal pop-in, hotspot beacon |
| `--ease-linear` | `linear` | Continuous | Subtle 3D model idle rotation (0.002 rad/frame) |

---

### 1.2 Core Interaction Choreography

#### A. Hero Headline & Editorial Reveals
- **Trigger:** Initial page load / route transition.
- **Motion:** Clip-path reveal from bottom up (`clip-path: polygon(0 100%, 100% 100%, 100% 100%, 0 100%)` to `polygon(0 0, 100% 0, 100% 100%, 0 100%)`).
- **Timing:** 900ms duration with `--ease-luxury`. Stagger child lines by 120ms.
- **Reduced Motion Alternative:** Instant opacity fade (300ms) with zero spatial translation.

#### B. 3D Perspective Card Tilt
- **Trigger:** Mouse movement over card boundaries (`pointermove`).
- **Motion:** Dynamic CSS 3D transform (`rotateX`, `rotateY`) calculated via cursor offset from card center, clamped to maximum `±8°`.
- **Specular Highlight:** An ambient radial gradient overlay tracks the cursor position to simulate dynamic Champagne Gold metallic light refraction across the surface.
- **Timing:** 150ms spring dampening to prevent jitter.

#### C. Scroll-Linked Parallax & Depth Layers
- **Trigger:** Window scroll progress through section bounding rect.
- **Motion:** Background photography translates at `0.15x` scroll rate; foreground typographic watermarks translate at `0.05x`.
- **Performance Safeguard:** Evaluated strictly inside `requestAnimationFrame` using CSS `transform: translate3d()` to ensure GPU compositing without layout reflows.

#### D. Interactive 3D Hotspot Transitions
- **Trigger:** Selection of a campus zone (Click or Keyboard `Enter`).
- **Motion:** The 3D camera smoothly glides along an interpolated Catmull-Rom spline toward the target building, slowing to a gentle stop with `--ease-luxury` while the corresponding descriptive card slides in from the right edge.

---

### 1.3 Accessibility & Reduced Motion Protocol
In compliance with WCAG 2.1 AA (Guideline 2.3.3):
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
In JavaScript:
- `useReducedMotion()` hook disables 3D camera animations, clamps parallax offsets to 0, and stops continuous background canvas loops.

---

## 2. Interactive 3D Campus Feasibility Analysis

### 2.1 Technical Architecture Comparison

We investigated the three primary technical pathways for implementing an interactive 3D campus visualization within a Next.js 15 App Router architecture:

| Evaluation Metric | Option 1: Three.js + React Three Fiber (R3F) + Drei | Option 2: Spline Web Runtime (`@splinetool/runtime`) | Option 3: Lightweight CSS3D / Canvas Turntable |
|---|---|---|---|
| **Architectural Fit** | **Optimal** — Native React integration, full TypeScript support, seamless bundle splitting | **Moderate** — Proprietary editor format, blackbox rendering, external hosting concerns | **High** — Minimal footprint, 100% fallback stability, simpler visuals |
| **Bundle Size Overhead** | ~140KB gzipped (R3F + Drei tree-shaken with dynamic import) | ~280KB – 450KB gzipped (heavy runtime bundle) | < 25KB gzipped |
| **Visual Customization** | **Unlimited** — Custom shaders, PBR materials, post-processing, gold glow | High visual fidelity, but locked into Spline cloud exporter | Limited to pre-rendered frames or basic planes |
| **Asset Licensing & Cost** | **Zero Cost** (100% open-source MIT licenses) | Requires Spline subscription for custom domains / asset export | **Zero Cost** |
| **Mobile Performance** | Highly controllable (DRACO loader, low-poly geometry, FPS throttles) | Can experience memory spikes on low-end iOS/Android devices | Flawless 60 FPS across all mobile devices |
| **Offline / Local Dev** | Operates 100% offline; assets served from local `/public/models/` | Relies on remote CDN assets or heavy `.splinecode` bundles | 100% local |
| **Recommended Verdict** | **RECOMMENDED PRIMARY CHOICE** (Clean, maintainable, production-proven) | NOT RECOMMENDED for primary architecture | **RECOMMENDED AS MOBILE / ACCESSIBILITY FALLBACK** |

---

### 2.2 Model Creation & Performance Budget

To ensure fast load times and battery-friendly rendering, any 3D asset must conform to a strict **EduNova 3D Budget**:

```
                 [ EDUNOVA 3D CAMPUS ASSET SPECIFICATION ]
┌─────────────────────────────────┬──────────────────────────────────────────┐
│ Parameter                       │ Target Budget / Constraint               │
├─────────────────────────────────┼──────────────────────────────────────────┤
│ File Format                     │ Binary glTF (.glb)                       │
│ Compression                     │ DRACO Geometry Compression + KTX2 / WebP │
│ Total File Size                 │ <= 1.4 MB (Target: ~950 KB)              │
│ Triangle Count                  │ <= 42,000 Polygons (Full Masterplan)     │
│ Draw Calls                      │ <= 18 Draw Calls (Batched Meshes)        │
│ Texture Resolution              │ 1024x1024 Baked Ambient Occlusion Map    │
│ Lighting Strategy               │ 1 Directional Sun Light + Baked AO       │
│ Shadow Strategy                 │ Baked contact shadows (Zero dynamic shadow map) │
│ Target Frame Rate (Desktop)     │ 60 FPS stable                            │
│ Target Frame Rate (Mobile)      │ 30 – 60 FPS                              │
└─────────────────────────────────┴──────────────────────────────────────────┘
```

### 2.3 Licensing & Institutional Safeguards
- **Zero Real Campus Model Assumption:** As confirmed in Stage 03.2, no physical 3D scan of EduNova exists. The 3D campus model will be created as a **stylized, low-poly architectural masterplan concept**, clearly labeled:
  *“Illustrative 3D Architectural Masterplan Concept • Academic Session 2027–28.”*
- **No Paid Dependencies:** All procedural generation, Blender assets, shaders, and loaders will utilize MIT or CC0 permissive public assets.

---

### 2.4 Mobile Optimization & Tiered Hardware Degradation

To prevent thermal throttling and memory crashes on budget mobile devices:
1. **Tier Detection:** On load, the system checks `navigator.hardwareConcurrency`, device memory, and GPU vendor via WebGL unmasked renderer string.
2. **Tier 1 (Modern Desktop / High-End Tablet):** Full R3F WebGL view, interactive orbit controls, bloom post-processing, and specular gold highlights.
3. **Tier 2 (Mid-Range Mobile):** R3F with disabled post-processing, capped at 30 FPS, canvas resolution clamped to `dpr = 1`.
4. **Tier 3 (Budget Mobile / Low Battery / Reduced Motion):** Automatically bypasses WebGL canvas entirely. Renders a high-resolution interactive vector SVG campus map with tap-enabled hotspots and instantaneous modal drawers.

---

### 2.5 Dual-Mode Accessibility Strategy
Web-based 3D graphics must never isolate users who rely on assistive technologies or keyboards:

```
                  ┌─────────────────────────────────────────┐
                  │      3D Campus Masterplan Viewer        │
                  │   (HTML5 <canvas> role="application")   │
                  └────────────────────┬────────────────────┘
                                       │
                ┌──────────────────────┴──────────────────────┐
                ▼                                             ▼
     [ Interactive 3D Canvas ]                   [ Accessible Semantic DOM ]
  • Arrow keys: Orbit / Pan                   • Hidden <ul aria-label="Campus Zones">
  • Pinch / Wheel: Zoom                       • <li><button>Academic Wing A</button></li>
  • Raycaster: Hover building glow            • Screen reader announces selected zone
  • Visual gold hotspot markers               • Focus ring highlights 3D building bounds
```

1. **Keyboard Traversal:** Pressing `Tab` focuses through each campus hotspot sequentially.
2. **Screen Reader Live Announcements:** Selecting a hotspot updates an `aria-live="polite"` container announcing the zone name, grade levels housed, and facilities available.
3. **Toggle Control:** A prominent button in the 3D viewer toolbar (*“Switch to 2D Plan View”*) allows immediate switching between 3D spatial mode and an accessible 2D architectural map.

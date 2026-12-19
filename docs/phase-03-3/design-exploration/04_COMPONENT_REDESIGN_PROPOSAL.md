# EduNova International School
## Document 04: Component Redesign Specifications & Design Board

**Document Code:** `EDUNOVA-P03.3-COMP-004`  
**Phase:** 03.3 — Premium Frontend Experience Transformation  
**Stage:** 03.3A — Design Exploration Only  
**Purpose:** Precise visual and technical specifications for elevated heroes, cards, buttons, section headers, and 3D spatial controls

---

## 1. Redesigned Page Hero Archetypes

To replace the repetitive single-gradient `PageHero`, three tailored hero archetypes are established:

```
  ┌─────────────────────────┐  ┌─────────────────────────┐  ┌─────────────────────────┐
  │  HERO 1: CINEMATIC      │  │  HERO 2: SPATIAL 3D     │  │  HERO 3: ASYMMETRIC     │
  │  ARCHITECTURAL HERO     │  │  INTERACTIVE HERO       │  │  EDITORIAL SPLIT HERO   │
  ├─────────────────────────┤  ├─────────────────────────┤  ├─────────────────────────┤
  │ Full-bleed photography  │  │ Real-time WebGL canvas  │  │ 60/40 Typography & Art  │
  │ Atmospheric gradient    │  │ Floating HUD badge      │  │ Editorial drop caps     │
  │ Floating gold title card│  │ Interactive camera orbit│  │ Roman numeral watermark │
  │ For: /about, /academics │  │ For: /infrastructure    │  │ For: /principal-message │
  └─────────────────────────┘  └─────────────────────────┘  └─────────────────────────┘
```

### 1.1 Hero 1 — Cinematic Architectural Hero
- **Target Pages:** `/about`, `/academics`, `/admissions`
- **Structure:**
  - Background: Full-width high-resolution architectural photography with subtle 10-second ken-burns scale (`scale(1.0)` to `scale(1.05)`).
  - Overlay: Dual gradient scrim — bottom-to-top Midnight Navy (`from-[#10243A] via-[#10243A]/60 to-transparent`) and top-left champagne ambient light vignette.
  - Foreground: Glassmorphic floating card anchored in bottom-left containing dark gold pill badge, Playfair Display title with gold italicized accent word, and two CTA buttons.

### 1.2 Hero 2 — Spatial 3D Interactive Hero
- **Target Pages:** `/infrastructure`, `/facilities`
- **Structure:**
  - Background: Dynamic WebGL interactive canvas rendering a stylized architectural model of the campus or lab facility.
  - Foreground HUD: Left-aligned floating pill with coordinate telemetry (`KNOWLEDGE SECTOR 14 • ARCHITECTURAL MASTERPLAN`), Playfair title, and an on-canvas 3D control pill (*“Click & Drag to Orbit • Scroll to Zoom”*).

### 1.3 Hero 3 — Asymmetric Editorial Split Hero
- **Target Pages:** `/vision-mission`, `/principal-message`, `/faculty`
- **Structure:**
  - Left Column (55% width): Warm Ivory canvas, oversized Playfair typography with dramatic letter-spacing, quote callout, and gold signature line.
  - Right Column (45% width): Tall portrait photograph of Dr. Evelyn Vance or faculty leadership framed in an elegant Champagne Gold double-line border with offset shadow.

---

## 2. Four Premium Card Archetypes

```
┌─────────────────────────────────┐   ┌─────────────────────────────────┐
│ CARD TYPE 1: PERSPECTIVE TILT   │   │ CARD TYPE 2: CINEMATIC INSET    │
│ • Gyroscopic 3D mouse tilt      │   │ • Full-bleed photo with scrim   │
│ • Metallic Champagne Gold rim   │   │ • Hidden spec drawer on hover   │
│ • Frosted glassmorphism         │   │ • Floating gold category tag    │
│ Best for: Academic Stages       │   │ Best for: Facilities & Studios  │
├─────────────────────────────────┤   ├─────────────────────────────────┤
│ CARD TYPE 3: EDITORIAL METRIC   │   │ CARD TYPE 4: HOTSPOT DRAWER     │
│ • Roman numeral watermark       │   │ • Synchronized with 3D canvas   │
│ • High-contrast typographic stat│   │ • Live telemetry & grade tags   │
│ • Gold hairline top border      │   │ • Instant transit & floor specs │
│ Best for: Honors & Achievements │   │ Best for: Interactive 3D Master │
└─────────────────────────────────┘   └─────────────────────────────────┘
```

### 2.1 Card Type 1 — Glassmorphic Perspective Tilt Card
- **CSS Architecture:**
  ```css
  .card-perspective {
    transform-style: preserve-3d;
    perspective: 1000px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(198, 161, 91, 0.35); /* Champagne Gold border */
    box-shadow: 0 10px 30px -10px rgba(16, 36, 58, 0.08), 
                inset 0 1px 0 rgba(255, 255, 255, 0.8);
    transition: transform 0.25s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.25s ease;
  }
  .card-perspective:hover {
    box-shadow: 0 20px 40px -15px rgba(16, 36, 58, 0.16),
                0 0 20px 2px rgba(198, 161, 91, 0.2); /* Gold glow */
  }
  ```
- **Content Elements:**
  - Gold badge with custom icon.
  - Playfair H3 heading with subtle font-serif ligature.
  - Manrope body description.
  - Hover arrow button that slides right by +4px with a gold shimmer effect.

### 2.2 Card Type 2 — Cinematic Inset Chapter Card
- **Best for:** `/facilities` & `/gallery`
- **Visual Presentation:** 16:10 aspect-ratio frame. Rich photography showing laboratory workstations or library reading rooms.
- **Hover Reveal:** On mouse enter, the bottom content card elevates smoothly, revealing 4 bulleted technical specifications (*“Digital analytical sensors”, “Fume extraction hoods”*), and a gold circular exploration button.

### 2.3 Card Type 3 — Editorial Metric Card
- **Best for:** `/achievements` & `/about` milestones
- **Visual Presentation:** Pure Warm Ivory surface with a 2px top border in brushed Champagne Gold.
- **Typographic Treatment:** Large Roman numeral watermark (`I`, `II`, `III`) at 20% opacity behind a bold qualitative heading (*“Scholastic Inquisitiveness”*), followed by a curated narrative excerpt.

### 2.4 Card Type 4 — Interactive Hotspot Spatial Drawer Card
- **Best for:** 3D Campus Masterplan section
- **Behavior:** Docked to the right viewport margin (desktop) or bottom sheet (mobile).
- **Features:** Shows high-resolution gallery of the selected building, square footage, grade levels housed, sustainability rating, and a *“Take Virtual Walkthrough”* CTA.

---

## 3. Button & Microinteraction Specifications

| Button Variant | Idle Appearance | Hover State | Active State | Focus State (A11y) |
|---|---|---|---|---|
| **Primary Gold Sovereign** | Solid Champagne Gold (`#C6A15B`), Navy text, subtle gold drop-shadow | Background darkens to `#B58E47`, shadow expands +4px, subtle scale `1.02x` | Scale down to `0.98x`, inset shadow | `outline-none ring-2 ring-gold-500 ring-offset-2` |
| **Institutional Navy Hero** | Midnight Navy (`#10243A`), White text, 1px gold border | Background shifts to Royal Navy (`#193B5A`), gold border glows | Scale `0.98x` | `ring-2 ring-navy-900 ring-offset-2` |
| **Editorial Hairline Ghost** | Transparent background, 1px gold border, Gold text | Fills with `rgba(198, 161, 91, 0.1)`, text brightens | Background `rgba(198, 161, 91, 0.2)` | `ring-2 ring-gold-400` |
| **Magnetic Hotspot Pin** | Pulsing circular gold beacon with translucent halo | Expands from 32px to 44px, tooltip appears above | Camera locks to hotspot | High-contrast white focus ring |

---

## 4. 3D Campus Viewer Widget Design Specification

```
┌────────────────────────────────────────────────────────────────────────┐
│  [3D SPATIAL CAMPUS VIEWER]                         [2D Plan View] [✕] │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│               [▲ North]                                                │
│                                           (●) STEM Hub                 │
│                                                                        │
│        (●) Academic Wings                                              │
│                                   (●) Sports Arena                     │
│                                                                        │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│  [+] Zoom In  [-] Zoom Out  [↺ Reset View]   • Real-Time Spatial Master │
└────────────────────────────────────────────────────────────────────────┘
```

- **Top HUD:** Campus name, orientation compass needle (`▲ N`), and a prominent toggle switch between *3D Orbital View* and *Accessible 2D Blueprint*.
- **Bottom Control Dock:** Clean frosted glass bar featuring Zoom In, Zoom Out, Camera Orbit Reset, and Tour Autoplay buttons.
- **Performance Monitor:** Built-in dynamic resolution scaler that drops canvas pixel ratio if frame rendering time exceeds 16.6ms.

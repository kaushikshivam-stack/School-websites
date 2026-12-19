import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

const CAPTURES_DIR = path.resolve("docs/phase-03-3/mockup-captures");
const PDF_OUTPUT_PATH = path.resolve("EduNova_Phase_03_3A_Design_Exploration.pdf");

async function buildPdf() {
  console.log("=================================================================");
  console.log("Compiling EduNova_Phase_03_3A_Design_Exploration.pdf");
  console.log("=================================================================");

  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  const PAGE_WIDTH = 842; // A4 Landscape width
  const PAGE_HEIGHT = 595; // A4 Landscape height
  const TOTAL_PAGES = 10;

  // Colors
  const navyDark = rgb(0.063, 0.141, 0.227); // #10243A
  const navyRoyal = rgb(0.098, 0.231, 0.353); // #193B5A
  const gold = rgb(0.776, 0.631, 0.357); // #C6A15B
  const ivory = rgb(0.973, 0.965, 0.941); // #F8F6F0
  const white = rgb(1, 1, 1);
  const charcoal = rgb(0.145, 0.169, 0.196); // #252B32
  const borderGray = rgb(0.85, 0.85, 0.85);
  const emerald = rgb(0.086, 0.639, 0.29);

  function drawHeader(page, title, subtitle, pageNum) {
    // Header banner
    page.drawRectangle({
      x: 0,
      y: PAGE_HEIGHT - 65,
      width: PAGE_WIDTH,
      height: 65,
      color: navyDark,
    });
    // Gold line
    page.drawRectangle({
      x: 0,
      y: PAGE_HEIGHT - 68,
      width: PAGE_WIDTH,
      height: 3,
      color: gold,
    });

    // Title
    page.drawText(title, {
      x: 36,
      y: PAGE_HEIGHT - 34,
      size: 15,
      font: fontBold,
      color: white,
    });
    page.drawText(subtitle, {
      x: 36,
      y: PAGE_HEIGHT - 50,
      size: 9,
      font: fontRegular,
      color: rgb(0.85, 0.85, 0.85),
    });

    // Header Right
    page.drawText("EduNova • Stage 03.3A Design Exploration", {
      x: PAGE_WIDTH - 260,
      y: PAGE_HEIGHT - 34,
      size: 10,
      font: fontBold,
      color: gold,
    });
    page.drawText(`Page ${pageNum} of ${TOTAL_PAGES}`, {
      x: PAGE_WIDTH - 260,
      y: PAGE_HEIGHT - 50,
      size: 9,
      font: fontRegular,
      color: white,
    });

    // Footer
    page.drawRectangle({
      x: 0,
      y: 0,
      width: PAGE_WIDTH,
      height: 24,
      color: ivory,
    });
    page.drawLine({
      start: { x: 0, y: 24 },
      end: { x: PAGE_WIDTH, y: 24 },
      thickness: 0.5,
      color: borderGray,
    });
    page.drawText(
      "CONFIDENTIAL — EduNova International School Phase 03.3A Design Exploration & Approval Folio",
      {
        x: 36,
        y: 8,
        size: 7.5,
        font: fontRegular,
        color: charcoal,
      }
    );
    page.drawText("Design Exploration Only • Zero Production Code Modified • Strict Governance Gate", {
      x: PAGE_WIDTH - 360,
      y: 8,
      size: 7.5,
      font: fontBold,
      color: navyDark,
    });
  }

  // ==========================================
  // PAGE 1: COVER PAGE
  // ==========================================
  const p1 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  // Dark luxury cover background
  p1.drawRectangle({
    x: 0,
    y: 0,
    width: PAGE_WIDTH,
    height: PAGE_HEIGHT,
    color: navyDark,
  });

  // Gold framing border
  p1.drawRectangle({
    x: 30,
    y: 30,
    width: PAGE_WIDTH - 60,
    height: PAGE_HEIGHT - 60,
    borderColor: gold,
    borderWidth: 1.5,
  });

  p1.drawRectangle({
    x: 36,
    y: 36,
    width: PAGE_WIDTH - 72,
    height: PAGE_HEIGHT - 72,
    borderColor: rgb(0.2, 0.3, 0.4),
    borderWidth: 0.5,
  });

  // Cover Content
  p1.drawText("EDUNOVA INTERNATIONAL SCHOOL", {
    x: 60,
    y: PAGE_HEIGHT - 120,
    size: 13,
    font: fontBold,
    color: gold,
  });

  p1.drawText("Inspiring Excellence. Shaping Tomorrow.", {
    x: 60,
    y: PAGE_HEIGHT - 138,
    size: 10,
    font: fontOblique,
    color: rgb(0.8, 0.8, 0.8),
  });

  p1.drawText("PHASE 03.3A — IMMERSIVE 3D VISUAL DESIGN", {
    x: 60,
    y: PAGE_HEIGHT - 210,
    size: 26,
    font: fontBold,
    color: white,
  });

  p1.drawText("EXPLORATION & EXECUTIVE APPROVAL FOLIO", {
    x: 60,
    y: PAGE_HEIGHT - 245,
    size: 26,
    font: fontBold,
    color: gold,
  });

  p1.drawText(
    "A comprehensive creative direction and architectural feasibility presentation proposing three distinct,\nworld-class design concepts to elevate EduNova into a luxury cinematic benchmark with spatial 3D interaction.",
    {
      x: 60,
      y: PAGE_HEIGHT - 290,
      size: 11,
      font: fontRegular,
      color: rgb(0.85, 0.85, 0.85),
      lineHeight: 18,
    }
  );

  // Metadata cards
  const metaY = PAGE_HEIGHT - 420;
  p1.drawRectangle({
    x: 60,
    y: metaY,
    width: PAGE_WIDTH - 120,
    height: 90,
    color: rgb(0.09, 0.2, 0.3),
    borderColor: gold,
    borderWidth: 0.8,
  });

  p1.drawText("EXECUTIVE METADATA & GOVERNANCE RECORD", {
    x: 80,
    y: metaY + 68,
    size: 9.5,
    font: fontBold,
    color: gold,
  });

  p1.drawText("• Phase / Stage: Phase 03.3A — Design Exploration Only", {
    x: 80,
    y: metaY + 50,
    size: 8.5,
    font: fontRegular,
    color: white,
  });
  p1.drawText("• Brand Identity: Luxury International (Midnight Navy #10243A, Champagne Gold #C6A15B, Warm Ivory #F8F6F0)", {
    x: 80,
    y: metaY + 34,
    size: 8.5,
    font: fontRegular,
    color: white,
  });
  p1.drawText("• Production Status: Strictly Unmodified (Phase 04 & Backend on Hold; zero dependencies installed in production)", {
    x: 80,
    y: metaY + 18,
    size: 8.5,
    font: fontBold,
    color: rgb(0.4, 0.9, 0.6),
  });

  p1.drawText("Confidential • Prepared for Institutional Governing Board Review • November 2026", {
    x: 60,
    y: 50,
    size: 8,
    font: fontRegular,
    color: rgb(0.6, 0.6, 0.6),
  });

  // ==========================================
  // PAGE 2: DESIGN AUDIT & FINDINGS
  // ==========================================
  const p2 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawHeader(
    p2,
    "Executive Design Audit: Current Frontend Analysis & Gap Assessment",
    "Systematic review of 18 completed public routes against global luxury school benchmarks",
    2
  );

  // Top summary box
  p2.drawRectangle({
    x: 36,
    y: PAGE_HEIGHT - 145,
    width: PAGE_WIDTH - 72,
    height: 65,
    color: ivory,
    borderColor: borderGray,
    borderWidth: 0.5,
  });

  p2.drawText("AUDIT EXECUTIVE SUMMARY", {
    x: 50,
    y: PAGE_HEIGHT - 95,
    size: 10,
    font: fontBold,
    color: navyDark,
  });
  p2.drawText(
    "Phase 03 delivered complete functional compliance, 0px overflow, and zero storage leakage. However, an in-depth design audit\nreveals that the existing UI relies on repetitive hero layouts, formulaic white cards, and lacks spatial 3D storytelling.\nElevating EduNova to global luxury standards requires introducing differentiated hero archetypes, dynamic cards, and a 3D campus.",
    {
      x: 50,
      y: PAGE_HEIGHT - 110,
      size: 8.5,
      font: fontRegular,
      color: charcoal,
      lineHeight: 13,
    }
  );

  // 4 Findings Columns
  const cardW = (PAGE_WIDTH - 72 - 30) / 4;
  const colY = 70;
  const colH = PAGE_HEIGHT - 235;

  const findings = [
    {
      title: "1. Repetitive Hero",
      badge: "SOURCE VERIFIED",
      color: rgb(0.8, 0.3, 0.3),
      points: [
        "17 inner routes share identical PageHero gradient & radial blurred circles.",
        "Zero contextual photography or 3D geometry in inner page headers.",
        "Pages like /academics and /terms feel visually interchangeable at top.",
      ],
    },
    {
      title: "2. Card Uniformity",
      badge: "SOURCE VERIFIED",
      color: rgb(0.8, 0.3, 0.3),
      points: [
        ">85% of cards use generic white box with 1px border and flat shadow.",
        "Hover feedback is strictly 2D with minimal tactile luxury feel.",
        "World-class labs presented in same containers as legal notices.",
      ],
    },
    {
      title: "3. Spatial Absence",
      badge: "HIGH OPPORTUNITY",
      color: gold,
      points: [
        "Campus masterplan is communicated only through text and static lists.",
        "Parents cannot experience the 18-acre scale, zoning, or lab locations.",
        "Interactive 3D digital twin offers huge institutional differentiation.",
      ],
    },
    {
      title: "4. Motion Restraint",
      badge: "ACCESSIBILITY SAFE",
      color: emerald,
      points: [
        "Current site lacks cinematic reveals, scroll parallax, and micro-physics.",
        "Great performance baseline, but feels static compared to luxury peers.",
        "Elevation must preserve strict WCAG AA & prefers-reduced-motion.",
      ],
    },
  ];

  for (let c = 0; c < findings.length; c++) {
    const f = findings[c];
    const x = 36 + c * (cardW + 10);
    p2.drawRectangle({
      x,
      y: colY,
      width: cardW,
      height: colH,
      color: white,
      borderColor: borderGray,
      borderWidth: 0.5,
    });

    p2.drawRectangle({
      x,
      y: colY + colH - 22,
      width: cardW,
      height: 22,
      color: navyDark,
    });
    p2.drawText(f.title, {
      x: x + 8,
      y: colY + colH - 15,
      size: 8.5,
      font: fontBold,
      color: white,
    });

    p2.drawText(f.badge, {
      x: x + 8,
      y: colY + colH - 36,
      size: 7,
      font: fontBold,
      color: f.color,
    });

    let pY = colY + colH - 55;
    for (const pt of f.points) {
      p2.drawText("•", { x: x + 8, y: pY, size: 8, font: fontBold, color: gold });
      p2.drawText(pt, {
        x: x + 16,
        y: pY,
        size: 7.5,
        font: fontRegular,
        color: charcoal,
        lineHeight: 11,
      });
      pY -= 38;
    }
  }

  // Helper for Mockup visual pages
  async function drawMockupPage(page, title, subtitle, deskImgName, mobImgName, pageNum, conceptNotes) {
    drawHeader(page, title, subtitle, pageNum);

    // Concept notes box
    page.drawRectangle({
      x: 36,
      y: PAGE_HEIGHT - 110,
      width: PAGE_WIDTH - 72,
      height: 35,
      color: ivory,
      borderColor: borderGray,
      borderWidth: 0.5,
    });

    page.drawText(conceptNotes, {
      x: 48,
      y: PAGE_HEIGHT - 94,
      size: 8,
      font: fontRegular,
      color: charcoal,
      lineHeight: 12,
    });

    const boxY = 36;
    const boxH = PAGE_HEIGHT - 155;

    // Desktop box (Left: 490 wide)
    const deskBoxX = 36;
    const deskBoxW = 490;
    page.drawRectangle({
      x: deskBoxX,
      y: boxY,
      width: deskBoxW,
      height: boxH,
      color: white,
      borderColor: borderGray,
      borderWidth: 0.5,
    });
    page.drawRectangle({
      x: deskBoxX,
      y: boxY + boxH - 20,
      width: deskBoxW,
      height: 20,
      color: navyDark,
    });
    page.drawText("DESKTOP VIEWPORT (1440px) — NATIVE 16:10 RATIO (ZERO STRETCHING)", {
      x: deskBoxX + 12,
      y: boxY + boxH - 14,
      size: 7.5,
      font: fontBold,
      color: white,
    });

    const deskImgPath = path.join(CAPTURES_DIR, deskImgName);
    if (fs.existsSync(deskImgPath)) {
      const bytes = fs.readFileSync(deskImgPath);
      const img = await pdfDoc.embedPng(bytes);
      const maxW = deskBoxW - 16;
      const maxH = boxH - 32;
      const scale = Math.min(maxW / img.width, maxH / img.height);
      const rW = img.width * scale;
      const rH = img.height * scale;
      page.drawImage(img, {
        x: deskBoxX + (deskBoxW - rW) / 2,
        y: boxY + 6 + (maxH - rH) / 2,
        width: rW,
        height: rH,
      });
    }

    // Mobile box (Right: 240 wide)
    const mobBoxX = 540;
    const mobBoxW = PAGE_WIDTH - 36 - mobBoxX;
    page.drawRectangle({
      x: mobBoxX,
      y: boxY,
      width: mobBoxW,
      height: boxH,
      color: white,
      borderColor: borderGray,
      borderWidth: 0.5,
    });
    page.drawRectangle({
      x: mobBoxX,
      y: boxY + boxH - 20,
      width: mobBoxW,
      height: 20,
      color: gold,
    });
    page.drawText("MOBILE VIEWPORT (390px) — NATIVE PROPORTION", {
      x: mobBoxX + 10,
      y: boxY + boxH - 14,
      size: 7.5,
      font: fontBold,
      color: navyDark,
    });

    const mobImgPath = path.join(CAPTURES_DIR, mobImgName);
    if (fs.existsSync(mobImgPath)) {
      const bytes = fs.readFileSync(mobImgPath);
      const img = await pdfDoc.embedPng(bytes);
      const maxW = mobBoxW - 16;
      const maxH = boxH - 32;
      const scale = Math.min(maxW / img.width, maxH / img.height);
      const rW = img.width * scale;
      const rH = img.height * scale;
      page.drawImage(img, {
        x: mobBoxX + (mobBoxW - rW) / 2,
        y: boxY + 6 + (maxH - rH) / 2,
        width: rW,
        height: rH,
      });
    }
  }

  // ==========================================
  // PAGE 3: CONCEPT A VISUAL MOCKUP
  // ==========================================
  const p3 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  await drawMockupPage(
    p3,
    "Design Exploration Concept A — Cinematic Heritage",
    "Timeless international-school luxury with grand architectural photography and restrained 3D accents",
    "01_concept_a_desktop.png",
    "02_concept_a_mobile.png",
    3,
    "CONCEPT A HIGHLIGHTS: Classical rotunda twilight panorama hero, Frosted ivory navigation deepening on scroll,\nGold-framed heritage academic cards, and a restrained classical wireframe 3D masterplan portal. Low performance risk."
  );

  // ==========================================
  // PAGE 4: CONCEPT B VISUAL MOCKUP
  // ==========================================
  const p4 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  await drawMockupPage(
    p4,
    "Design Exploration Concept B — Immersive Future Campus (RECOMMENDED)",
    "Educational innovation with real-time interactive 3D WebGL campus masterplan & pulsing hotspots",
    "03_concept_b_desktop.png",
    "04_concept_b_mobile.png",
    4,
    "CONCEPT B HIGHLIGHTS: Real-time 3D spatial digital twin, Floating telemetry navbar, 6 interactive campus hotspots,\nCatmull-Rom camera orbits, Glassmorphic perspective tilt cards, and accessible 2D blueprint fallback. Maximum differentiation."
  );

  // ==========================================
  // PAGE 5: CONCEPT C VISUAL MOCKUP
  // ==========================================
  const p5 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  await drawMockupPage(
    p5,
    "Design Exploration Concept C — Editorial Immersive Luxury",
    "High-fashion academic monograph aesthetic with asymmetric grid reveals & 3D sculptural plinth",
    "05_concept_c_desktop.png",
    "06_concept_c_mobile.png",
    5,
    "CONCEPT C HIGHLIGHTS: Monograph-inspired typographic scale, Roman numeral section markers, Asymmetric grid spreads,\nRight-hand framed photo with embedded 3D rotating gold crest, and high-contrast editorial storytelling."
  );

  // ==========================================
  // PAGE 6: REPRESENTATIVE INNER PAGE MOCKUP
  // ==========================================
  const p6 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawHeader(
    p6,
    "Representative Inner Page Concept: /facilities & /infrastructure",
    "Elevated hero with 3D spatial lab explosion view, specifications drawer, and chapter cards",
    6
  );

  const p6BoxH = PAGE_HEIGHT - 110;
  const innerImgPath = path.join(CAPTURES_DIR, "07_inner_facilities_desktop.png");
  if (fs.existsSync(innerImgPath)) {
    const bytes = fs.readFileSync(innerImgPath);
    const img = await pdfDoc.embedPng(bytes);
    const maxW = PAGE_WIDTH - 72;
    const maxH = p6BoxH - 20;
    const scale = Math.min(maxW / img.width, maxH / img.height);
    const rW = img.width * scale;
    const rH = img.height * scale;

    p6.drawRectangle({
      x: 36,
      y: 35,
      width: PAGE_WIDTH - 72,
      height: p6BoxH,
      color: white,
      borderColor: borderGray,
      borderWidth: 0.5,
    });
    p6.drawImage(img, {
      x: 36 + (PAGE_WIDTH - 72 - rW) / 2,
      y: 40 + (maxH - rH) / 2,
      width: rW,
      height: rH,
    });
  }

  // ==========================================
  // PAGE 7: COMPONENT DESIGN BOARD
  // ==========================================
  const p7 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawHeader(
    p7,
    "Component Design Board: 4 Luxury Card Archetypes & Microinteractions",
    "Specifications for 3D perspective tilt cards, metallic gold buttons, and spatial HUD controls",
    7
  );

  const compImgPath = path.join(CAPTURES_DIR, "08_component_board_desktop.png");
  if (fs.existsSync(compImgPath)) {
    const bytes = fs.readFileSync(compImgPath);
    const img = await pdfDoc.embedPng(bytes);
    const maxW = PAGE_WIDTH - 72;
    const maxH = p6BoxH - 20;
    const scale = Math.min(maxW / img.width, maxH / img.height);
    const rW = img.width * scale;
    const rH = img.height * scale;

    p7.drawRectangle({
      x: 36,
      y: 35,
      width: PAGE_WIDTH - 72,
      height: p6BoxH,
      color: white,
      borderColor: borderGray,
      borderWidth: 0.5,
    });
    p7.drawImage(img, {
      x: 36 + (PAGE_WIDTH - 72 - rW) / 2,
      y: 40 + (maxH - rH) / 2,
      width: rW,
      height: rH,
    });
  }

  // ==========================================
  // PAGE 8: MOTION & 3D FEASIBILITY
  // ==========================================
  const p8 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawHeader(
    p8,
    "Motion Choreography & 3D WebGL Technical Feasibility",
    "Engineering architecture for 60 FPS performance, low-poly glTF asset budget, and accessibility",
    8
  );

  const halfW = (PAGE_WIDTH - 72 - 20) / 2;
  const boxTop = PAGE_HEIGHT - 95;
  const cardBoxH = PAGE_HEIGHT - 135;

  // Left: Motion Architecture
  p8.drawRectangle({
    x: 36,
    y: 35,
    width: halfW,
    height: cardBoxH,
    color: white,
    borderColor: borderGray,
    borderWidth: 0.5,
  });
  p8.drawRectangle({
    x: 36,
    y: 35 + cardBoxH - 22,
    width: halfW,
    height: 22,
    color: navyDark,
  });
  p8.drawText("MOTION SYSTEM & TIMING ARCHITECTURE", {
    x: 46,
    y: 35 + cardBoxH - 15,
    size: 8.5,
    font: fontBold,
    color: white,
  });

  const motionItems = [
    { label: "Headline Reveals", val: "cubic-bezier(0.16, 1, 0.3, 1) • 900ms duration • 120ms stagger" },
    { label: "Card 3D Perspective", val: "Pointer-tracking rotateX/Y clamped to ±8° with specular gold shimmer" },
    { label: "Parallax Scrolling", val: "GPU translate3d at 0.15x scroll delta; clamped to prevent reflow" },
    { label: "Navigation Drawer", val: "Spring physics (1, 80, 15, 0) with focus trapping & Esc dismiss" },
    { label: "Button Interactions", val: "Active scale down to 0.98x with radial gold bloom on hover" },
    { label: "Reduced Motion", val: "Strict prefers-reduced-motion override disabling all continuous canvas loops" },
  ];

  let mY = 35 + cardBoxH - 45;
  for (const item of motionItems) {
    p8.drawText(item.label, { x: 46, y: mY, size: 8, font: fontBold, color: gold });
    p8.drawText(item.val, { x: 46, y: mY - 12, size: 7.5, font: fontRegular, color: charcoal });
    mY -= 32;
  }

  // Right: 3D Feasibility & Asset Budget
  const rightX = 36 + halfW + 20;
  p8.drawRectangle({
    x: rightX,
    y: 35,
    width: halfW,
    height: cardBoxH,
    color: white,
    borderColor: borderGray,
    borderWidth: 0.5,
  });
  p8.drawRectangle({
    x: rightX,
    y: 35 + cardBoxH - 22,
    width: halfW,
    height: 22,
    color: navyRoyal,
  });
  p8.drawText("3D CAMPUS ASSET & PERFORMANCE BUDGET", {
    x: rightX + 10,
    y: 35 + cardBoxH - 15,
    size: 8.5,
    font: fontBold,
    color: white,
  });

  const techSpecs = [
    { label: "Technology Framework", val: "Three.js + React Three Fiber + Drei (Open Source, 0 licensing cost)" },
    { label: "File Format & Compression", val: "Binary glTF (.glb) with DRACO geometry & KTX2 texture compression" },
    { label: "Asset Size Budget", val: "<= 1.4 MB total (Target: ~950 KB) • Main bundle impact: 0 KB via lazy import" },
    { label: "Geometry & Draw Calls", val: "<= 42,000 Triangles total • <= 18 Draw Calls (Batched instancing)" },
    { label: "Lighting Strategy", val: "1 Directional Sun Light + 1024x1024 Baked Ambient Occlusion Map" },
    { label: "Mobile GPU Degradation", val: "Tiered fallback: Budget mobile auto-switches to 2D SVG blueprint" },
    { label: "Accessibility (WCAG AA)", val: "Tab-accessible hotspots with aria-live updates and Arrow-key camera orbit" },
  ];

  let tY = 35 + cardBoxH - 45;
  for (const item of techSpecs) {
    p8.drawText(item.label, { x: rightX + 10, y: tY, size: 8, font: fontBold, color: navyDark });
    p8.drawText(item.val, { x: rightX + 10, y: tY - 12, size: 7.5, font: fontRegular, color: charcoal });
    tY -= 32;
  }

  // ==========================================
  // PAGE 9: SIDE-BY-SIDE CONCEPT COMPARISON
  // ==========================================
  const p9 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawHeader(
    p9,
    "Side-by-Side Concept Evaluation & Feasibility Comparison Matrix",
    "Systematic comparison of Concepts A, B, and C across 8 strategic, technical, and UX dimensions",
    9
  );

  const compTableTop = PAGE_HEIGHT - 95;
  const compColW = [160, 200, 200, 200];
  const compHeaders = ["Evaluation Dimension", "Concept A: Heritage", "Concept B: Future Campus", "Concept C: Editorial Luxury"];

  p9.drawRectangle({
    x: 36,
    y: compTableTop - 22,
    width: PAGE_WIDTH - 72,
    height: 22,
    color: navyDark,
  });

  let cX = 46;
  for (let i = 0; i < compHeaders.length; i++) {
    p9.drawText(compHeaders[i], { x: cX, y: compTableTop - 15, size: 8, font: fontBold, color: white });
    cX += compColW[i];
  }

  const compRows = [
    ["Aesthetic Character", "Timeless British/Swiss academy", "Cutting-edge innovation academy", "Architectural monograph luxury"],
    ["3D Immersion Level", "Ambient / Restrained wireframe", "Deep interactive spatial masterplan", "Sculptural scale exhibit on plinth"],
    ["Homepage Differentiator", "Cinematic rotunda twilight panorama", "Real-time 3D camera orbit & hotspots", "Asymmetric magazine typography"],
    ["Card Architecture", "Gold-framed photographic cards", "Glassmorphic perspective tilt cards", "Asymmetric staggered editorial grid"],
    ["Implementation Complexity", "Low-Medium (3-4 weeks)", "Medium-High (5-6 weeks)", "Medium (4 weeks)"],
    ["Mobile Performance Risk", "Low (Mostly 2D + Parallax)", "Controlled (Tiered 2D/3D fallback)", "Low-Medium (Curated reveals)"],
    ["Accessibility Overhead", "Minimal (Standard semantic DOM)", "Moderate (Requires dual-mode 2D switch)", "Minimal (Clean semantic HTML)"],
    ["Strategic Institutional Impact", "Reinforces traditional pedigree", "Maximum global competitive edge", "High cultural & academic prestige"],
  ];

  let compRowY = compTableTop - 45;
  for (let r = 0; r < compRows.length; r++) {
    const row = compRows[r];
    if (r % 2 === 0) {
      p9.drawRectangle({
        x: 36,
        y: compRowY - 6,
        width: PAGE_WIDTH - 72,
        height: 28,
        color: ivory,
      });
    }

    cX = 46;
    p9.drawText(row[0], { x: cX, y: compRowY + 6, size: 7.5, font: fontBold, color: navyDark });
    cX += compColW[0];

    p9.drawText(row[1], { x: cX, y: compRowY + 6, size: 7.5, font: fontRegular, color: charcoal });
    cX += compColW[1];

    p9.drawText(row[2], { x: cX, y: compRowY + 6, size: 7.5, font: fontBold, color: r === 7 ? emerald : charcoal });
    cX += compColW[2];

    p9.drawText(row[3], { x: cX, y: compRowY + 6, size: 7.5, font: fontRegular, color: charcoal });

    compRowY -= 32;
  }

  // ==========================================
  // PAGE 10: RECOMMENDATION & APPROVAL DECISION
  // ==========================================
  const p10 = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  drawHeader(
    p10,
    "Strategic Creative Recommendation & Executive Approval Decision Gate",
    "Formal synthesis, institutional risk review, and stage-gate authorization sign-off",
    10
  );

  // Recommendation box
  p10.drawRectangle({
    x: 36,
    y: PAGE_HEIGHT - 215,
    width: PAGE_WIDTH - 72,
    height: 110,
    color: ivory,
    borderColor: gold,
    borderWidth: 1.5,
  });

  p10.drawText("EXECUTIVE RECOMMENDATION: HYBRID OF CONCEPT B WITH EDITORIAL REFINEMENTS FROM CONCEPT C", {
    x: 50,
    y: PAGE_HEIGHT - 125,
    size: 10,
    font: fontBold,
    color: navyDark,
  });

  const recDetail =
    "1. Primary Spatial Engine: Adopt Concept B's Interactive 3D Spatial Campus Masterplan using Three.js/R3F to solve the single largest\n   institutional presentation gap: conveying the physical scale, zoning, and world-class nature of the 18-acre EduNova campus.\n2. Typographic & Card Refinements: Infuse Concept C's sophisticated editorial typography (Roman numeral markers, asymmetric layout\n   contrast) into inner pages (/facilities, /faculty, /academics) to ensure a warm, prestigious academic atmosphere rather than cold sci-fi.\n3. Mobile & Accessibility Guarantee: Strict automated tier degradation ensuring budget devices load the lightweight 2D interactive blueprint\n   with 60 FPS fluidity, zero battery drain, and 100% WCAG 2.1 AA keyboard/screen-reader compliance.";
  p10.drawText(recDetail, {
    x: 50,
    y: PAGE_HEIGHT - 148,
    size: 8,
    font: fontRegular,
    color: charcoal,
    lineHeight: 14,
  });

  // Approval Sign-off Box
  p10.drawRectangle({
    x: 36,
    y: 40,
    width: PAGE_WIDTH - 72,
    height: 200,
    color: white,
    borderColor: navyDark,
    borderWidth: 1,
  });

  p10.drawRectangle({
    x: 36,
    y: 240 - 24,
    width: PAGE_WIDTH - 72,
    height: 24,
    color: navyDark,
  });
  p10.drawText("STAGE 03.3A FORMAL APPROVAL & SELECTION DECISION", {
    x: 50,
    y: 240 - 16,
    size: 9,
    font: fontBold,
    color: white,
  });

  p10.drawText("Please select the approved design direction to authorize Stage 03.3B prototyping:", {
    x: 50,
    y: 195,
    size: 9,
    font: fontBold,
    color: charcoal,
  });

  p10.drawText("[  ] OPTION 1: CONCEPT A (Cinematic Heritage — Traditional luxury, large photography, restrained 3D wireframe)", {
    x: 60,
    y: 175,
    size: 8.5,
    font: fontRegular,
    color: charcoal,
  });
  p10.drawText("[  ] OPTION 2: CONCEPT B (Immersive Future Campus — Spatial 3D WebGL masterplan, interactive hotspots, floating depth)", {
    x: 60,
    y: 155,
    size: 8.5,
    font: fontBold,
    color: navyDark,
  });
  p10.drawText("[  ] OPTION 3: CONCEPT C (Editorial Immersive Luxury — Magazine typography, asymmetric reveals, sculptural plinth exhibit)", {
    x: 60,
    y: 135,
    size: 8.5,
    font: fontRegular,
    color: charcoal,
  });
  p10.drawText("[  ] OPTION 4: HYBRID DIRECTION (Recommended: Concept B 3D Spatial Masterplan + Concept C Editorial Typography)", {
    x: 60,
    y: 115,
    size: 8.5,
    font: fontBold,
    color: gold,
  });

  // Sign-off line
  p10.drawLine({
    start: { x: 50, y: 75 },
    end: { x: 300, y: 75 },
    thickness: 1,
    color: borderGray,
  });
  p10.drawText("Authorized Signatory / Governing Board Representative", {
    x: 50,
    y: 60,
    size: 8,
    font: fontRegular,
    color: charcoal,
  });

  p10.drawLine({
    start: { x: 500, y: 75 },
    end: { x: 750, y: 75 },
    thickness: 1,
    color: borderGray,
  });
  p10.drawText("Date of Formal Stage Authorization", {
    x: 500,
    y: 60,
    size: 8,
    font: fontRegular,
    color: charcoal,
  });

  // Save PDF
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(PDF_OUTPUT_PATH, pdfBytes);
  console.log(`\n=================================================================`);
  console.log(`Design Exploration PDF compiled successfully!`);
  console.log(`Location: ${PDF_OUTPUT_PATH}`);
  console.log(`File Size: ${(pdfBytes.length / (1024 * 1024)).toFixed(2)} MB (${pdfBytes.length} bytes)`);
  console.log(`Total Pages: ${TOTAL_PAGES}`);
  console.log(`=================================================================`);
}

buildPdf().catch((err) => {
  console.error("FATAL ERROR compiling PDF:", err);
  process.exit(1);
});

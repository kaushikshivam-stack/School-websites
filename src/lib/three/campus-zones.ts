/**
 * EduNova International School - 3D Campus Explorer Zone Definitions
 * Preserves the exact 4 approved zones from PRD, SRS, and UI/UX Specification.
 * All specifications and descriptions are illustrative conceptual designs for demonstration.
 */

export interface CampusZone {
  id: number;
  slug: string;
  badge: string;
  title: string;
  role: string;
  description: string;
  specs: string;
  keyPoints: string[];
  cameraPosition: { x: number; y: number; z: number };
  lookAtTarget: { x: number; y: number; z: number };
  hotspotPosition: [number, number, number];
  accentColor: string;
  linkHref: string;
}

export const CAMPUS_ZONES: CampusZone[] = [
  {
    id: 0,
    slug: "rotunda",
    badge: "ZONE 01 • SCHOLARLY HEART",
    title: "Central Knowledge Rotunda",
    role: "Illustrative Concept • Collegiate Library Commons",
    description:
      "A neoclassical collegiate rotunda featuring tiered limestone plinth steps, an octastyle entrance portico, fluted Doric peristyle colonnade, clerestory arched windows, and a majestic champagne-gold ribbed dome.",
    specs: "Multi-tiered reading rotunda, classical peristyle colonnade, lantern dome, study carrels (Illustrative Concept)",
    keyPoints: [
      "Tiered limestone podium and octastyle entrance portico",
      "Peristyle colonnade with 16 fluted Doric columns and capitals",
      "Ribbed hemispherical dome with illuminated lantern cupola",
      "Acoustically isolated doctoral study carrels and catalog suites",
    ],
    // Framed into left 60% of viewport to prevent occlusion by the right-hand drawer
    cameraPosition: { x: -6, y: 21, z: 30 },
    lookAtTarget: { x: 3.5, y: 4.5, z: 0 },
    hotspotPosition: [0, 13.5, 0],
    accentColor: "#C6A15B",
    linkHref: "/facilities",
  },
  {
    id: 1,
    slug: "stem",
    badge: "ZONE 02 • INNOVATION & RESEARCH",
    title: "Composite STEM & Robotics Pavilion",
    role: "Illustrative Concept • Applied Science & Discovery",
    description:
      "A contemporary research pavilion with cantilevered structural bays, rhythmically articulated steel piers, continuous double-glazed curtain walls, and rooftop solar canopy terrace overlooking the academic quadrangle.",
    specs: "Cantilevered research bays, modular robotics experimentation areas, computational modeling suites (Illustrative Concept)",
    keyPoints: [
      "Cantilevered upper research bay with structural steel piers",
      "Rhythmic curtain wall glazing with champagne-gold solar louvers",
      "Rooftop photovoltaic canopy and outdoor experimentation terrace",
      "Modular physics, chemistry, biology and robotics project suites",
    ],
    cameraPosition: { x: 16, y: 19, z: 18 },
    lookAtTarget: { x: 23, y: 4, z: -4 },
    hotspotPosition: [20, 10.5, -4],
    accentColor: "#193B5A",
    linkHref: "/facilities",
  },
  {
    id: 2,
    slug: "wings",
    badge: "ZONE 03 • TUTORIAL SUITES",
    title: "Academic Learning Wings",
    role: "Illustrative Concept • Tutorial & Seminar Suites",
    description:
      "Collegiate quadrangular learning wings connected by a covered cloistered colonnade loggia. Features repeated rhythmic window embrasures, landscaped interior tutorial courtyards, and biophilic natural cross-ventilation.",
    specs: "Cloistered loggia walkway, landscaped tutorial courtyard, modular Socratic seminar rooms (Illustrative Concept)",
    keyPoints: [
      "Two-story modular classroom wings with repeated fenestration",
      "Colonnaded covered walkway loggia connecting to courtyard",
      "Cloistered landscaped garden court with natural cross-ventilation",
      "Socratic tutorial suites and collaborative discussion seminar rooms",
    ],
    cameraPosition: { x: -24, y: 19, z: 18 },
    lookAtTarget: { x: -16, y: 3.5, z: -2 },
    hotspotPosition: [-20, 10.5, -2],
    accentColor: "#193B5A",
    linkHref: "/academics",
  },
  {
    id: 3,
    slug: "aquatics",
    badge: "ZONE 04 • ATHLETICS & CULTURE",
    title: "Aquatics & Performing Arts Dome",
    role: "Illustrative Concept • Sports & Symphonic Center",
    description:
      "A sweeping arched barrel-vaulted pavilion supported by external structural arch ribs with gold trim. Features a grand curtain-wall proscenium entrance hall, indoor multi-lane aquatic training pool volume, and symphonic rehearsal hall.",
    specs: "Sweeping arched barrel vault, external structural ribs, curtain-wall proscenium lobby (Illustrative Concept)",
    keyPoints: [
      "Sweeping barrel vault with gold-accented external structural ribs",
      "Grand double-height proscenium entrance lobby with curtain glazing",
      "Multi-lane indoor aquatic training pool and viewing concourse",
      "Performing arts symphonic hall and acoustic rehearsal suites",
    ],
    cameraPosition: { x: -6, y: 24, z: -2 },
    lookAtTarget: { x: 3.5, y: 4.5, z: -22 },
    hotspotPosition: [0, 11.5, -22],
    accentColor: "#C6A15B",
    linkHref: "/facilities",
  },
];

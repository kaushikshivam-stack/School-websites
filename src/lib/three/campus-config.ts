/**
 * EduNova International School - 3D Campus Explorer Configuration
 * Defines brand colors, camera constraints, lighting presets, and rendering parameters.
 * Aligned with Option 4 Hybrid: Luxury Navy + Champagne Gold + Warm Ivory.
 */

export const CAMPUS_COLORS = {
  // Primary Palette
  midnightNavy: 0x10243a,
  royalNavy: 0x193b5a,
  ultraNavy: 0x0a1624,
  champagneGold: 0xc6a15b,
  lightGold: 0xe6ca85,
  darkGold: 0xaa863e,
  warmIvory: 0xf8f6f0,
  pureWhite: 0xffffff,

  // Architectural Materials
  ivoryLimestone: 0xf6f3eb,     // Warm natural limestone for classical and modern facades
  ivoryTrim: 0xfbf9f4,          // Light ivory cornices, balustrades, and window surrounds
  slateNavyAccent: 0x1c354e,    // Architectural dark navy base, spandrel panels, and fascias
  curtainWallGlass: 0x163b5e,   // Deep reflective architectural glass
  mullionDarkNavy: 0x0f2134,    // Window mullions, steel trusses, and structural framing

  // Landscape & Grounding
  emeraldLawn: 0x163e2e,        // Manicured campus quadrangle turf
  hedgeGreen: 0x113123,         // Dense evergreen boxwood landscape hedges
  plazaSandstone: 0x274363,     // Main pedestrian plaza sandstone pavers
  promenadePaver: 0x315073,     // Radial ceremonial walkway pavers
  podiumStone: 0x14283f,        // Tiered campus base podium stone
  waterReflecting: 0x143c5b,    // Ceremonial reflecting pool surface
} as const;

export const CAMERA_CONFIG = {
  // Majestic bird's-eye composition framing the four quadrants and central rotunda
  initialPosition: { x: 0, y: 48, z: 68 },
  initialTarget: { x: 0, y: 3.5, z: -2 },
  fov: 40,
  near: 1,
  far: 500,
  minDistance: 18,
  maxDistance: 115,
  maxPolarAngle: Math.PI / 2.14, // 84 degrees: prevents underground camera clipping
  dampingFactor: 0.05,
  transitionSpeed: 0.055,        // Responsive, majestic camera glide (1.5s completion)
} as const;

export type LightingPresetId = "daylight" | "golden" | "twilight";

export interface LightingPresetConfig {
  id: LightingPresetId;
  name: string;
  badge: string;
  description: string;
  ambient: {
    color: number;
    intensity: number;
  };
  sun: {
    color: number;
    intensity: number;
    position: [number, number, number];
  };
  rim: {
    color: number;
    intensity: number;
    position: [number, number, number];
  };
  hemi: {
    skyColor: number;
    groundColor: number;
    intensity: number;
  };
  accent: {
    color: number;
    intensity: number;
    position: [number, number, number];
  };
  background: number;
  fog: {
    color: number;
    near: number;
    far: number;
  };
  emissiveIntensity: number;
  emissiveColor: number;
}

export const LIGHTING_PRESETS: Record<LightingPresetId, LightingPresetConfig> = {
  daylight: {
    id: "daylight",
    name: "Daylight",
    badge: "ACADEMIC CLARITY",
    description: "Clear, sophisticated midday sunlight with soft ivory facade fill and balanced gold reflections.",
    ambient: {
      color: 0xf8f6f0,
      intensity: 0.95,
    },
    sun: {
      color: 0xfff9ee,
      intensity: 1.5,
      position: [45, 70, 35],
    },
    rim: {
      color: 0xe6ca85,
      intensity: 0.55,
      position: [-35, 28, -45],
    },
    hemi: {
      skyColor: 0xebf3fc,
      groundColor: 0x193b5a,
      intensity: 0.35,
    },
    accent: {
      color: 0xfff0d0,
      intensity: 0.1,
      position: [0, 10, 30],
    },
    background: 0x0a1624,
    fog: {
      color: 0x0a1624,
      near: 75,
      far: 165,
    },
    emissiveIntensity: 0.0,
    emissiveColor: 0xffcb6b,
  },
  golden: {
    id: "golden",
    name: "Golden Hour",
    badge: "LATE AFTERNOON",
    description: "Warm late-afternoon sunlight casting elongated architectural shadows and rich champagne highlights.",
    ambient: {
      color: 0xf5dfbe,
      intensity: 0.85,
    },
    sun: {
      color: 0xffc870,
      intensity: 1.8,
      position: [68, 28, 22],
    },
    rim: {
      color: 0xffe2a0,
      intensity: 0.85,
      position: [-45, 18, -45],
    },
    hemi: {
      skyColor: 0xfde3b5,
      groundColor: 0x1c3550,
      intensity: 0.5,
    },
    accent: {
      color: 0xffb84d,
      intensity: 0.25,
      position: [20, 12, 35],
    },
    background: 0x0f1826,
    fog: {
      color: 0x0f1826,
      near: 70,
      far: 160,
    },
    emissiveIntensity: 0.12,
    emissiveColor: 0xffba55,
  },
  twilight: {
    id: "twilight",
    name: "Twilight Prestige",
    badge: "EVENING ILLUMINATION",
    description: "Deep sapphire night sky with warm 3000K architectural facade uplighting and illuminated interior windows.",
    ambient: {
      color: 0x224268,
      intensity: 0.75, // Preserves facade clarity so buildings are never muddy or overly dark
    },
    sun: {
      color: 0x8baecc, // Cool sapphire moonlight key
      intensity: 0.7,
      position: [-35, 60, -35],
    },
    rim: {
      color: 0xd4a045, // Warm gold architectural rim
      intensity: 0.9,
      position: [-30, 22, -40],
    },
    hemi: {
      skyColor: 0x244b7a,
      groundColor: 0x0c1a2c,
      intensity: 0.45,
    },
    accent: {
      color: 0xffd27d, // Warm 3000K architectural facade uplighting
      intensity: 1.35,
      position: [12, 10, 25],
    },
    background: 0x070d18,
    fog: {
      color: 0x070d18,
      near: 65,
      far: 155,
    },
    emissiveIntensity: 0.45, // Inviting interior light through windows & rotunda lantern
    emissiveColor: 0xffd075,
  },
};

export const LIGHTING_CONFIG = {
  ambient: LIGHTING_PRESETS.daylight.ambient,
  sun: LIGHTING_PRESETS.daylight.sun,
  rim: LIGHTING_PRESETS.daylight.rim,
} as const;

"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  CAMPUS_COLORS,
  LIGHTING_PRESETS,
  type LightingPresetId,
} from "@/lib/three/campus-config";

interface CampusBuildingsProps {
  activeZoneId: number | null;
  onSelectZone: (id: number) => void;
  lightingPreset?: LightingPresetId;
  prefersReducedMotion?: boolean;
}

export function CampusBuildings({
  activeZoneId,
  onSelectZone,
  lightingPreset = "daylight",
  prefersReducedMotion = false,
}: CampusBuildingsProps) {
  // Shared architectural PBR materials ensuring minimal state switches & draw calls
  const materials = useMemo(() => {
    return {
      // 1. Classical & Contemporary Facade Stone
      ivoryLimestone: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.ivoryLimestone,
        roughness: 0.38,
        metalness: 0.04,
      }),
      ivoryTrim: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.ivoryTrim,
        roughness: 0.28,
        metalness: 0.08,
      }),
      // 2. High-Tech Glass & Facade Fenestration
      curtainWallGlass: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.curtainWallGlass,
        roughness: 0.08,
        metalness: 0.88,
        transparent: true,
        opacity: 0.88,
      }),
      activeGlassHighlight: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.lightGold,
        roughness: 0.15,
        metalness: 0.8,
        transparent: true,
        opacity: 0.92,
      }),
      // 3. Structural Navy Framing & Mullions
      mullionDarkNavy: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.mullionDarkNavy,
        roughness: 0.45,
        metalness: 0.4,
      }),
      slateNavyAccent: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.slateNavyAccent,
        roughness: 0.35,
        metalness: 0.5,
      }),
      // 4. Champagne Gold Architectural Detailing
      champagneGold: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.champagneGold,
        roughness: 0.22,
        metalness: 0.72,
      }),
      activeGoldAccent: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.lightGold,
        emissive: CAMPUS_COLORS.champagneGold,
        emissiveIntensity: 0.3,
        roughness: 0.18,
        metalness: 0.8,
      }),
      darkGoldTrim: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.darkGold,
        roughness: 0.3,
        metalness: 0.65,
      }),
    };
  }, []);

  // Smooth architectural interior emissive window glow lerp
  useFrame((_, delta) => {
    const preset = LIGHTING_PRESETS[lightingPreset] || LIGHTING_PRESETS.daylight;
    const lerpFactor = prefersReducedMotion ? 1.0 : Math.min(1.0, delta * 3.4);

    if (materials.curtainWallGlass) {
      materials.curtainWallGlass.emissive.lerp(new THREE.Color(preset.emissiveColor), lerpFactor);
      materials.curtainWallGlass.emissiveIntensity = THREE.MathUtils.lerp(
        materials.curtainWallGlass.emissiveIntensity,
        preset.emissiveIntensity,
        lerpFactor
      );
    }
  });

  // Shared geometry definitions for the Rotunda's 16 peristyle columns
  const rotundaColumns = useMemo(() => {
    const cols = [];
    const count = 16;
    const radius = 7.6;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      cols.push({
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
      });
    }
    return cols;
  }, []);

  // Structural solar louvers for STEM Pavilion
  const stemLouvers = useMemo(() => {
    const louvers = [];
    for (let i = -7; i <= 7; i += 1.4) {
      louvers.push(i);
    }
    return louvers;
  }, []);

  // Rhythmic window bays for Academic Wings
  const wingWindows = useMemo(() => {
    const windows = [];
    for (let i = -6; i <= 6; i += 2.0) {
      windows.push(i);
    }
    return windows;
  }, []);

  return (
    <group name="campus-architectural-structures">
      {/* ================================================================= */}
      {/* 1. ZONE 01: CENTRAL KNOWLEDGE ROTUNDA                             */}
      {/* ================================================================= */}
      <group
        name="zone-01-rotunda"
        position={[0, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectZone(0);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {/* Tiered Classical Plinth (3 Concentric Stepped Circular Tiers) */}
        <mesh position={[0, 0.2, 0]} receiveShadow material={materials.ivoryLimestone}>
          <cylinderGeometry args={[10.6, 11.0, 0.4, 48]} />
        </mesh>
        <mesh position={[0, 0.55, 0]} receiveShadow material={materials.ivoryTrim}>
          <cylinderGeometry args={[9.8, 10.2, 0.3, 48]} />
        </mesh>
        <mesh position={[0, 0.85, 0]} receiveShadow material={materials.ivoryLimestone}>
          <cylinderGeometry args={[9.0, 9.4, 0.3, 48]} />
        </mesh>

        {/* Rotunda Cylindrical Base Drum */}
        <mesh
          position={[0, 2.6, 0]}
          castShadow
          receiveShadow
          material={activeZoneId === 0 ? materials.activeGoldAccent : materials.ivoryLimestone}
        >
          <cylinderGeometry args={[8.0, 8.4, 3.2, 48]} />
        </mesh>

        {/* Recessed Ground Level Ribbon Windows */}
        <mesh position={[0, 2.6, 0]} material={materials.curtainWallGlass}>
          <cylinderGeometry args={[8.05, 8.45, 1.4, 32]} />
        </mesh>

        {/* 16 Fluted Doric Colonnade with Individual Plinths & Capitals */}
        {rotundaColumns.map((col, idx) => (
          <group key={`rot-col-${idx}`} position={[col.x, 0, col.z]}>
            {/* Square Base Plinth */}
            <mesh position={[0, 1.15, 0]} castShadow material={materials.ivoryTrim}>
              <boxGeometry args={[0.7, 0.3, 0.7]} />
            </mesh>
            {/* Fluted Column Shaft */}
            <mesh position={[0, 3.0, 0]} castShadow material={materials.ivoryLimestone}>
              <cylinderGeometry args={[0.26, 0.32, 3.4, 16]} />
            </mesh>
            {/* Classical Doric Capital */}
            <mesh position={[0, 4.8, 0]} castShadow material={materials.champagneGold}>
              <cylinderGeometry args={[0.42, 0.28, 0.25, 16]} />
            </mesh>
          </group>
        ))}

        {/* Classical Octastyle Entrance Portico (South Facade Entrance) */}
        <group position={[0, 0, 8.6]}>
          {/* Portico Entrance Platform */}
          <mesh position={[0, 0.55, 0.8]} receiveShadow material={materials.ivoryLimestone}>
            <boxGeometry args={[6.4, 0.3, 2.4]} />
          </mesh>
          {/* Portico Steps Leading to Plaza */}
          <mesh position={[0, 0.25, 2.2]} receiveShadow material={materials.ivoryTrim}>
            <boxGeometry args={[7.2, 0.25, 1.2]} />
          </mesh>
          {/* Portico Columns */}
          {[-2.4, -0.8, 0.8, 2.4].map((px, i) => (
            <mesh key={`port-col-${i}`} position={[px, 2.8, 1.4]} castShadow material={materials.ivoryLimestone}>
              <cylinderGeometry args={[0.26, 0.3, 3.8, 12]} />
            </mesh>
          ))}
          {/* Classical Triangular Pediment */}
          <mesh position={[0, 5.2, 1.4]} rotation={[0, 0, Math.PI / 2]} castShadow material={materials.ivoryTrim}>
            <cylinderGeometry args={[0.05, 3.4, 1.2, 3]} />
          </mesh>
          {/* Gold Pediment Tympanum Accent */}
          <mesh position={[0, 5.0, 1.7]} rotation={[0, 0, Math.PI / 2]} material={materials.champagneGold}>
            <cylinderGeometry args={[0.04, 2.6, 0.1, 3]} />
          </mesh>
        </group>

        {/* Classical Multi-Tier Entablature Ring */}
        <mesh
          position={[0, 5.15, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
          material={materials.champagneGold}
        >
          <torusGeometry args={[7.8, 0.38, 12, 48]} />
        </mesh>
        <mesh
          position={[0, 5.5, 0]}
          castShadow
          material={materials.ivoryTrim}
        >
          <cylinderGeometry args={[7.6, 7.8, 0.35, 48]} />
        </mesh>

        {/* Clerestory Drum Gallery with Vertical Arched Windows */}
        <mesh position={[0, 6.2, 0]} castShadow material={materials.ivoryLimestone}>
          <cylinderGeometry args={[6.8, 7.0, 1.1, 48]} />
        </mesh>
        <mesh position={[0, 6.2, 0]} material={materials.curtainWallGlass}>
          <cylinderGeometry args={[6.85, 7.05, 0.75, 32]} />
        </mesh>
        <mesh
          position={[0, 6.8, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.champagneGold}
        >
          <torusGeometry args={[6.7, 0.2, 8, 48]} />
        </mesh>

        {/* Grand Classical Hemispherical Ribbed Dome */}
        <mesh
          position={[0, 7.0, 0]}
          castShadow
          material={activeZoneId === 0 ? materials.activeGoldAccent : materials.champagneGold}
        >
          <sphereGeometry args={[6.6, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>

        {/* 12 Exterior Architectural Ribs on the Dome */}
        {[...Array(12)].map((_, i) => {
          const rotAngle = (i / 12) * Math.PI;
          return (
            <mesh
              key={`dome-rib-${i}`}
              position={[0, 7.0, 0]}
              rotation={[0, rotAngle, 0]}
              material={materials.darkGoldTrim}
            >
              <torusGeometry args={[6.65, 0.08, 6, 24, Math.PI]} />
            </mesh>
          );
        })}

        {/* Lantern Attic Ring */}
        <mesh position={[0, 13.6, 0]} castShadow material={materials.ivoryTrim}>
          <cylinderGeometry args={[1.2, 1.4, 0.4, 24]} />
        </mesh>

        {/* Octagonal Lantern Cupola */}
        <mesh position={[0, 14.3, 0]} castShadow material={materials.champagneGold}>
          <cylinderGeometry args={[0.9, 1.0, 1.1, 8]} />
        </mesh>
        <mesh position={[0, 14.3, 0]} material={materials.curtainWallGlass}>
          <cylinderGeometry args={[0.92, 1.02, 0.7, 8]} />
        </mesh>

        {/* Spire Finial & Golden Sphere */}
        <mesh position={[0, 15.2, 0]} castShadow material={materials.champagneGold}>
          <coneGeometry args={[0.5, 1.0, 12]} />
        </mesh>
        <mesh position={[0, 15.9, 0]} castShadow material={materials.activeGoldAccent}>
          <sphereGeometry args={[0.3, 16, 16]} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* 2. ZONE 02: COMPOSITE STEM & ROBOTICS PAVILION                   */}
      {/* ================================================================= */}
      <group
        name="zone-02-stem-pavilion"
        position={[20, 0, -4]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectZone(1);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {/* Recessed Ground Level Podium & Glazed Atrium */}
        <mesh position={[0, 1.2, 0]} receiveShadow material={materials.slateNavyAccent}>
          <boxGeometry args={[13.5, 2.4, 9.0]} />
        </mesh>
        <mesh position={[0, 1.2, 0.2]} material={materials.curtainWallGlass}>
          <boxGeometry args={[13.7, 1.8, 9.2]} />
        </mesh>

        {/* Ground Level Entrance Vestibule Canopy */}
        <mesh position={[-4, 0.3, 5.0]} receiveShadow material={materials.ivoryLimestone}>
          <boxGeometry args={[4.5, 0.2, 2.0]} />
        </mesh>
        <mesh position={[-4, 2.4, 5.0]} castShadow material={materials.champagneGold}>
          <boxGeometry args={[4.8, 0.15, 2.2]} />
        </mesh>

        {/* Intermediate Structural Spandrel Floor Plate */}
        <mesh position={[0, 2.5, 0]} castShadow material={materials.ivoryTrim}>
          <boxGeometry args={[14.2, 0.3, 9.6]} />
        </mesh>

        {/* Dramatically Cantilevered Upper Research Bay (Protruding +1.8m North and South) */}
        <mesh
          position={[0, 4.4, 0.6]}
          castShadow
          receiveShadow
          material={activeZoneId === 1 ? materials.activeGoldAccent : materials.ivoryLimestone}
        >
          <boxGeometry args={[15.6, 3.4, 10.4]} />
        </mesh>

        {/* Continuous Double-Glazed Curtain Wall Bay */}
        <mesh
          position={[0, 4.4, 0.7]}
          material={activeZoneId === 1 ? materials.activeGlassHighlight : materials.curtainWallGlass}
        >
          <boxGeometry args={[15.8, 2.4, 10.6]} />
        </mesh>

        {/* Angled Structural Steel V-Piers Supporting the Cantilever */}
        {[-6.2, 6.2].map((px, i) => (
          <group key={`pier-${i}`} position={[px, 1.2, 4.8]}>
            <mesh rotation={[0, 0, i === 0 ? 0.25 : -0.25]} castShadow material={materials.mullionDarkNavy}>
              <cylinderGeometry args={[0.2, 0.2, 2.6, 12]} />
            </mesh>
            <mesh position={[0, 1.25, 0]} material={materials.champagneGold}>
              <sphereGeometry args={[0.28, 12, 12]} />
            </mesh>
          </group>
        ))}

        {/* Architectural Champagne-Gold Vertical Solar Louvers / Brise-Soleil */}
        {stemLouvers.map((lx, i) => (
          <mesh
            key={`louver-${i}`}
            position={[lx, 4.4, 5.95]}
            rotation={[0, 0.35, 0]}
            castShadow
            material={materials.champagneGold}
          >
            <boxGeometry args={[0.1, 2.5, 0.4]} />
          </mesh>
        ))}

        {/* Horizontal Continuous Roof Cornice & Fascia */}
        <mesh position={[0, 6.2, 0.6]} castShadow material={materials.champagneGold}>
          <boxGeometry args={[16.0, 0.3, 10.8]} />
        </mesh>

        {/* Rooftop Observation Terrace & Solar Pergola Canopy */}
        <mesh position={[0, 6.5, 0.6]} receiveShadow material={materials.slateNavyAccent}>
          <boxGeometry args={[12.0, 0.3, 7.0]} />
        </mesh>
        {/* Photovoltaic Solar Louver Canopy Array */}
        <mesh position={[0, 7.4, 0.6]} castShadow material={materials.mullionDarkNavy}>
          <boxGeometry args={[12.6, 0.15, 7.6]} />
        </mesh>
        {[-5.4, 5.4].map((tx, i) => (
          <mesh key={`trellis-post-${i}`} position={[tx, 6.9, 0.6]} material={materials.champagneGold}>
            <cylinderGeometry args={[0.12, 0.12, 1.0, 8]} />
          </mesh>
        ))}

        {/* Robotics Arena Glazed Testing Track Outrigger */}
        <group position={[0, 1.2, -6.0]}>
          <mesh receiveShadow material={materials.slateNavyAccent}>
            <boxGeometry args={[10.5, 2.4, 4.2]} />
          </mesh>
          <mesh position={[0, 0, -0.2]} material={materials.curtainWallGlass}>
            <boxGeometry args={[10.7, 1.8, 4.4]} />
          </mesh>
          <mesh position={[0, 1.3, 0]} material={materials.champagneGold}>
            <boxGeometry args={[11.0, 0.2, 4.6]} />
          </mesh>
        </group>
      </group>

      {/* ================================================================= */}
      {/* 3. ZONE 03: ACADEMIC LEARNING WINGS                              */}
      {/* ================================================================= */}
      <group
        name="zone-03-learning-wings"
        position={[-20, 0, -2]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectZone(2);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {/* Main 2-Story Academic Instruction Block */}
        <mesh
          position={[0, 2.7, 0]}
          castShadow
          receiveShadow
          material={activeZoneId === 2 ? materials.activeGoldAccent : materials.ivoryLimestone}
        >
          <boxGeometry args={[14.0, 5.4, 9.0]} />
        </mesh>

        {/* Rhythmic Classroom Window Embrasures (Upper Level) */}
        {wingWindows.map((wx, i) => (
          <group key={`win-up-${i}`} position={[wx, 3.8, 4.55]}>
            <mesh material={materials.mullionDarkNavy}>
              <boxGeometry args={[1.4, 1.6, 0.12]} />
            </mesh>
            <mesh position={[0, 0, 0.04]} material={materials.curtainWallGlass}>
              <boxGeometry args={[1.2, 1.4, 0.08]} />
            </mesh>
            <mesh position={[0, 0.9, 0.08]} material={materials.champagneGold}>
              <boxGeometry args={[1.5, 0.1, 0.16]} />
            </mesh>
          </group>
        ))}

        {/* Covered Cloister Loggia Walkway (Ground Level Arcade) */}
        <group position={[0, 0, 4.8]}>
          {/* Covered Loggia Ceiling Slab */}
          <mesh position={[0, 2.6, 1.2]} castShadow material={materials.ivoryTrim}>
            <boxGeometry args={[14.4, 0.25, 2.6]} />
          </mesh>
          {/* Colonnade of Square Limestone Cloister Piers */}
          {[-6.0, -3.6, -1.2, 1.2, 3.6, 6.0].map((px, i) => (
            <mesh key={`cloister-pier-${i}`} position={[px, 1.25, 2.3]} castShadow material={materials.ivoryLimestone}>
              <boxGeometry args={[0.45, 2.5, 0.45]} />
            </mesh>
          ))}
          {/* Stone Walkway Pavement */}
          <mesh position={[0, 0.1, 1.2]} receiveShadow material={materials.ivoryTrim}>
            <boxGeometry args={[14.2, 0.2, 2.5]} />
          </mesh>
        </group>

        {/* Perpendicular Socratic Seminar Wing (Creating Cloistered Courtyard) */}
        <group position={[-5.0, 0, 7.5]}>
          <mesh
            position={[0, 2.2, 0]}
            castShadow
            receiveShadow
            material={materials.ivoryLimestone}
          >
            <boxGeometry args={[5.2, 4.4, 6.8]} />
          </mesh>
          {/* Continuous Ribbon Windows */}
          <mesh position={[2.65, 2.2, 0]} material={materials.curtainWallGlass}>
            <boxGeometry args={[0.1, 1.4, 6.4]} />
          </mesh>
          <mesh position={[0, 4.45, 0]} material={materials.champagneGold}>
            <boxGeometry args={[5.5, 0.25, 7.1]} />
          </mesh>
        </group>

        {/* Cloistered Interior Tutorial Courtyard Turf & Paving */}
        <group position={[2.2, 0.08, 7.0]}>
          <mesh receiveShadow material={materials.ivoryTrim}>
            <boxGeometry args={[6.8, 0.1, 5.6]} />
          </mesh>
          <mesh position={[0, 0.06, 0]} receiveShadow material={materials.slateNavyAccent}>
            <boxGeometry args={[5.6, 0.05, 4.4]} />
          </mesh>
        </group>

        {/* Elegant Projecting Champagne-Gold Roof Cornice */}
        <mesh position={[0, 5.5, 0]} castShadow material={materials.champagneGold}>
          <boxGeometry args={[14.6, 0.3, 9.6]} />
        </mesh>
        {/* Recessed Clerestory Skylight Monitors */}
        <mesh position={[0, 5.9, 0]} castShadow material={materials.mullionDarkNavy}>
          <boxGeometry args={[10.0, 0.5, 5.0]} />
        </mesh>
        <mesh position={[0, 5.9, 0]} material={materials.curtainWallGlass}>
          <boxGeometry args={[10.2, 0.35, 5.2]} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* 4. ZONE 04: AQUATICS & PERFORMING ARTS DOME                       */}
      {/* ================================================================= */}
      <group
        name="zone-04-aquatics-dome"
        position={[0, 0, -22]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectZone(3);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {/* Base Foundation Plinth & Podium */}
        <mesh position={[0, 0.3, 0]} receiveShadow material={materials.slateNavyAccent}>
          <boxGeometry args={[20.5, 0.6, 17.5]} />
        </mesh>

        {/* Sweeping Arched Barrel Vaulted Shell (Parabolic Profile) */}
        <mesh
          position={[0, 4.2, 0]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
          receiveShadow
          material={activeZoneId === 3 ? materials.activeGoldAccent : materials.ivoryLimestone}
        >
          <cylinderGeometry args={[8.4, 8.4, 18.0, 36, 1, false, 0, Math.PI]} />
        </mesh>

        {/* Contrast Royal Navy Center Standing Seam Cladding */}
        <mesh
          position={[0, 4.25, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={materials.slateNavyAccent}
        >
          <cylinderGeometry args={[8.42, 8.42, 12.0, 36, 1, false, 0.1, Math.PI - 0.2]} />
        </mesh>

        {/* 5 Prominent External Structural Arch Buttress Ribs with Gold Trim */}
        {[-8.5, -4.2, 0, 4.2, 8.5].map((offset, i) => (
          <group key={`arch-rib-${i}`} position={[offset, 4.2, 0]}>
            {/* Structural Ivory Buttress Arch */}
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow material={materials.ivoryTrim}>
              <torusGeometry args={[8.65, 0.42, 12, 36, Math.PI]} />
            </mesh>
            {/* Champagne Gold Outer Trim Flange */}
            <mesh rotation={[0, 0, Math.PI / 2]} material={materials.champagneGold}>
              <torusGeometry args={[8.85, 0.12, 8, 36, Math.PI]} />
            </mesh>
            {/* Ground Pier Footing */}
            {[-8.6, 8.6].map((fx, fi) => (
              <mesh key={`foot-${fi}`} position={[0, 0.5, fx]} castShadow material={materials.slateNavyAccent}>
                <boxGeometry args={[0.9, 1.2, 0.9]} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Glazed Arched Curtain-Wall Proscenium Facade (Front Elevation) */}
        <group position={[0, 4.2, 8.95]}>
          <mesh
            material={activeZoneId === 3 ? materials.activeGlassHighlight : materials.curtainWallGlass}
          >
            <circleGeometry args={[8.25, 36, 0, Math.PI]} />
          </mesh>
          {/* Radial Mullion Grid Spiders */}
          {[...Array(7)].map((_, i) => {
            const angle = (i / 6) * Math.PI;
            return (
              <group key={`facade-mullion-${i}`} rotation={[0, 0, angle]}>
                <mesh position={[0, 4.1, 0.05]} material={materials.champagneGold}>
                  <cylinderGeometry args={[0.06, 0.06, 8.2, 8]} />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* Rear Glazed Arched End (North Elevation) */}
        <mesh position={[0, 4.2, -8.95]} rotation={[0, Math.PI, 0]} material={materials.curtainWallGlass}>
          <circleGeometry args={[8.25, 36, 0, Math.PI]} />
        </mesh>

        {/* Grand Performing Arts Double-Height Entrance Lobby Pavilion */}
        <group position={[0, 1.8, 10.6]}>
          {/* Lobby Structure */}
          <mesh castShadow receiveShadow material={materials.slateNavyAccent}>
            <boxGeometry args={[11.5, 3.6, 3.6]} />
          </mesh>
          {/* Double-Height Glass Curtain Wall */}
          <mesh position={[0, 0, 1.85]} material={materials.curtainWallGlass}>
            <boxGeometry args={[10.5, 3.0, 0.1]} />
          </mesh>
          {/* Cantilevered Gold Entrance Marquee */}
          <mesh position={[0, 2.0, 2.8]} castShadow material={materials.champagneGold}>
            <boxGeometry args={[8.5, 0.2, 2.4]} />
          </mesh>
          {/* Marquee Support Columns */}
          {[-3.8, 3.8].map((mx, i) => (
            <mesh key={`marq-col-${i}`} position={[mx, 0.9, 3.6]} material={materials.champagneGold}>
              <cylinderGeometry args={[0.1, 0.1, 2.0, 8]} />
            </mesh>
          ))}
          {/* Entrance Steps */}
          <mesh position={[0, -1.5, 2.4]} receiveShadow material={materials.ivoryTrim}>
            <boxGeometry args={[9.5, 0.3, 1.6]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

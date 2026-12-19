"use client";

import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import {
  CAMPUS_COLORS,
  LIGHTING_PRESETS,
  type LightingPresetId,
} from "@/lib/three/campus-config";

interface CampusEnvironmentProps {
  enableShadows?: boolean;
  lightingPreset?: LightingPresetId;
  prefersReducedMotion?: boolean;
}

export function CampusEnvironment({
  enableShadows = true,
  lightingPreset = "daylight",
  prefersReducedMotion = false,
}: CampusEnvironmentProps) {
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const rimRef = useRef<THREE.DirectionalLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const accentRef = useRef<THREE.DirectionalLight>(null);

  const { scene } = useThree();

  // Dynamic lerp transition between presets
  useFrame((_, delta) => {
    const preset = LIGHTING_PRESETS[lightingPreset] || LIGHTING_PRESETS.daylight;
    const lerpFactor = prefersReducedMotion ? 1.0 : Math.min(1.0, delta * 3.4);

    // 1. Ambient Light
    if (ambientRef.current) {
      ambientRef.current.color.lerp(new THREE.Color(preset.ambient.color), lerpFactor);
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        preset.ambient.intensity,
        lerpFactor
      );
    }

    // 2. Sunlight
    if (sunRef.current) {
      sunRef.current.color.lerp(new THREE.Color(preset.sun.color), lerpFactor);
      sunRef.current.intensity = THREE.MathUtils.lerp(
        sunRef.current.intensity,
        preset.sun.intensity,
        lerpFactor
      );
      const targetSunPos = new THREE.Vector3(...preset.sun.position);
      sunRef.current.position.lerp(targetSunPos, lerpFactor);
    }

    // 3. Rim Light
    if (rimRef.current) {
      rimRef.current.color.lerp(new THREE.Color(preset.rim.color), lerpFactor);
      rimRef.current.intensity = THREE.MathUtils.lerp(
        rimRef.current.intensity,
        preset.rim.intensity,
        lerpFactor
      );
      const targetRimPos = new THREE.Vector3(...preset.rim.position);
      rimRef.current.position.lerp(targetRimPos, lerpFactor);
    }

    // 4. Hemisphere Light
    if (hemiRef.current) {
      hemiRef.current.color.lerp(new THREE.Color(preset.hemi.skyColor), lerpFactor);
      hemiRef.current.groundColor.lerp(new THREE.Color(preset.hemi.groundColor), lerpFactor);
      hemiRef.current.intensity = THREE.MathUtils.lerp(
        hemiRef.current.intensity,
        preset.hemi.intensity,
        lerpFactor
      );
    }

    // 5. Architectural Accent Light
    if (accentRef.current) {
      accentRef.current.color.lerp(new THREE.Color(preset.accent.color), lerpFactor);
      accentRef.current.intensity = THREE.MathUtils.lerp(
        accentRef.current.intensity,
        preset.accent.intensity,
        lerpFactor
      );
      const targetAccentPos = new THREE.Vector3(...preset.accent.position);
      accentRef.current.position.lerp(targetAccentPos, lerpFactor);
    }

    // 6. Atmospheric Scene Fog
    if (scene.fog && scene.fog instanceof THREE.Fog) {
      scene.fog.color.lerp(new THREE.Color(preset.fog.color), lerpFactor);
      scene.fog.near = THREE.MathUtils.lerp(scene.fog.near, preset.fog.near, lerpFactor);
      scene.fog.far = THREE.MathUtils.lerp(scene.fog.far, preset.fog.far, lerpFactor);
    }

    // 7. Scene Background
    if (scene.background && scene.background instanceof THREE.Color) {
      scene.background.lerp(new THREE.Color(preset.background), lerpFactor);
    }
  });
  // Shared architectural landscape materials
  const materials = useMemo(() => {
    return {
      // 1. Podiums and Plazas
      podiumStone: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.podiumStone,
        roughness: 0.82,
        metalness: 0.08,
      }),
      plazaSandstone: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.plazaSandstone,
        roughness: 0.72,
        metalness: 0.12,
      }),
      promenadePaver: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.promenadePaver,
        roughness: 0.62,
        metalness: 0.15,
      }),
      goldPerimeterCoping: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.champagneGold,
        roughness: 0.28,
        metalness: 0.65,
      }),
      curbStoneIvory: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.ivoryTrim,
        roughness: 0.45,
        metalness: 0.05,
      }),
      // 2. Softscape & Planting
      emeraldLawn: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.emeraldLawn,
        roughness: 0.92,
        metalness: 0.02,
      }),
      hedgeGreen: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.hedgeGreen,
        roughness: 0.85,
        metalness: 0.02,
      }),
      treeTrunk: new THREE.MeshStandardMaterial({
        color: 0x3e2c1e,
        roughness: 0.88,
      }),
      cypressFoliage: new THREE.MeshStandardMaterial({
        color: 0x123a2b,
        roughness: 0.85,
      }),
      shadeTreeFoliage: new THREE.MeshStandardMaterial({
        color: 0x1b4a37,
        roughness: 0.82,
      }),
      // 3. Water Reflecting Feature
      reflectingWater: new THREE.MeshStandardMaterial({
        color: CAMPUS_COLORS.waterReflecting,
        roughness: 0.05,
        metalness: 0.9,
        transparent: true,
        opacity: 0.85,
      }),
    };
  }, []);

  // Stately Columnar Cypress Trees (Lining ceremonial avenues & Rotunda)
  const cypressTrees = useMemo(() => {
    return [
      // Rotunda perimeter allée
      { x: -9, z: 12 },
      { x: 9, z: 12 },
      { x: -11, z: 7 },
      { x: 11, z: 7 },
      { x: -11, z: -7 },
      { x: 11, z: -7 },
      // North promenade to Aquatics Dome
      { x: -5.5, z: -12 },
      { x: 5.5, z: -12 },
      { x: -5.5, z: -16 },
      { x: 5.5, z: -16 },
      // South entrance gate allée
      { x: -5.5, z: 24 },
      { x: 5.5, z: 24 },
      { x: -5.5, z: 30 },
      { x: 5.5, z: 30 },
    ];
  }, []);

  // Spreading Broadleaf Shade Trees (Courtyards & Quadrangles)
  const shadeTrees = useMemo(() => {
    return [
      // STEM Pavilion gardens
      { x: 13, z: -12, scale: 1.1 },
      { x: 27, z: -12, scale: 1.2 },
      { x: 29, z: 4, scale: 1.0 },
      { x: 12, z: 4, scale: 0.95 },
      // Academic Wings courtyard gardens
      { x: -13, z: -12, scale: 1.1 },
      { x: -27, z: -12, scale: 1.2 },
      { x: -28, z: 5, scale: 1.05 },
      { x: -12, z: 14, scale: 0.9 },
      // South-East & South-West park corners
      { x: 18, z: 22, scale: 1.25 },
      { x: -18, z: 22, scale: 1.25 },
    ];
  }, []);

  // Low Boxwood Ornamental Hedges
  const hedges = useMemo(() => {
    return [
      // Parterre framing
      { x: 0, z: 16.5, w: 9, d: 0.8 },
      { x: 11, z: -4, w: 0.8, d: 11 },
      { x: -11, z: -2, w: 0.8, d: 11 },
      { x: 0, z: -12.5, w: 10, d: 0.8 },
    ];
  }, []);

  return (
    <group name="campus-environmental-grounding">
      {/* ================================================================= */}
      {/* 1. ATMOSPHERIC ARCHITECTURAL LIGHTING                             */}
      {/* ================================================================= */}
      <ambientLight
        ref={ambientRef}
        color={LIGHTING_PRESETS[lightingPreset]?.ambient.color ?? LIGHTING_PRESETS.daylight.ambient.color}
        intensity={LIGHTING_PRESETS[lightingPreset]?.ambient.intensity ?? LIGHTING_PRESETS.daylight.ambient.intensity}
      />

      <directionalLight
        ref={sunRef}
        color={LIGHTING_PRESETS[lightingPreset]?.sun.color ?? LIGHTING_PRESETS.daylight.sun.color}
        intensity={LIGHTING_PRESETS[lightingPreset]?.sun.intensity ?? LIGHTING_PRESETS.daylight.sun.intensity}
        position={LIGHTING_PRESETS[lightingPreset]?.sun.position ?? LIGHTING_PRESETS.daylight.sun.position}
        castShadow={enableShadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={10}
        shadow-camera-far={160}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={45}
        shadow-camera-bottom={-45}
        shadow-bias={-0.0003}
      />

      <directionalLight
        ref={rimRef}
        color={LIGHTING_PRESETS[lightingPreset]?.rim.color ?? LIGHTING_PRESETS.daylight.rim.color}
        intensity={LIGHTING_PRESETS[lightingPreset]?.rim.intensity ?? LIGHTING_PRESETS.daylight.rim.intensity}
        position={LIGHTING_PRESETS[lightingPreset]?.rim.position ?? LIGHTING_PRESETS.daylight.rim.position}
      />

      <hemisphereLight
        ref={hemiRef}
        color={LIGHTING_PRESETS[lightingPreset]?.hemi.skyColor ?? LIGHTING_PRESETS.daylight.hemi.skyColor}
        groundColor={LIGHTING_PRESETS[lightingPreset]?.hemi.groundColor ?? LIGHTING_PRESETS.daylight.hemi.groundColor}
        intensity={LIGHTING_PRESETS[lightingPreset]?.hemi.intensity ?? LIGHTING_PRESETS.daylight.hemi.intensity}
      />

      <directionalLight
        ref={accentRef}
        color={LIGHTING_PRESETS[lightingPreset]?.accent.color ?? LIGHTING_PRESETS.daylight.accent.color}
        intensity={LIGHTING_PRESETS[lightingPreset]?.accent.intensity ?? LIGHTING_PRESETS.daylight.accent.intensity}
        position={LIGHTING_PRESETS[lightingPreset]?.accent.position ?? LIGHTING_PRESETS.daylight.accent.position}
      />

      {/* Subtle Atmospheric Linear Fog preserving building clarity */}
      <fog
        attach="fog"
        args={[
          LIGHTING_PRESETS[lightingPreset]?.fog.color ?? LIGHTING_PRESETS.daylight.fog.color,
          LIGHTING_PRESETS[lightingPreset]?.fog.near ?? LIGHTING_PRESETS.daylight.fog.near,
          LIGHTING_PRESETS[lightingPreset]?.fog.far ?? LIGHTING_PRESETS.daylight.fog.far,
        ]}
      />

      {/* ================================================================= */}
      {/* 2. MULTI-TIERED ARCHITECTURAL CAMPUS PLINTH                      */}
      {/* ================================================================= */}
      {/* Lower Foundation Podium Slab */}
      <mesh position={[0, -0.9, 0]} receiveShadow material={materials.podiumStone}>
        <cylinderGeometry args={[51, 52, 1.4, 64]} />
      </mesh>

      {/* Perimeter Gold Architectural Coping Rim */}
      <mesh position={[0, -0.15, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.goldPerimeterCoping}>
        <torusGeometry args={[50.8, 0.22, 10, 64]} />
      </mesh>

      {/* Upper Sandstone Plaza Terrace */}
      <mesh position={[0, -0.05, 0]} receiveShadow material={materials.plazaSandstone}>
        <cylinderGeometry args={[48.5, 49.5, 0.3, 64]} />
      </mesh>

      {/* Central Knowledge Rotunda Circular Plaza Ring */}
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={materials.promenadePaver}>
        <ringGeometry args={[10.8, 14.2, 48]} />
      </mesh>
      <mesh position={[0, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.curbStoneIvory}>
        <torusGeometry args={[14.2, 0.15, 8, 48]} />
      </mesh>

      {/* ================================================================= */}
      {/* 3. AXIAL PROMENADES & CEREMONIAL ESPLANADES                      */}
      {/* ================================================================= */}
      {/* North-South Grand Ceremonial Allée */}
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={materials.promenadePaver}>
        <planeGeometry args={[7.2, 88]} />
      </mesh>
      {/* Flanking Stone Curbs for Grand Allée */}
      {[-3.65, 3.65].map((cx, i) => (
        <mesh key={`all-curb-${i}`} position={[cx, 0.07, 0]} receiveShadow material={materials.curbStoneIvory}>
          <boxGeometry args={[0.2, 0.06, 88]} />
        </mesh>
      ))}

      {/* East-West Socratic Promenade (Linking STEM Pavilion & Academic Wings) */}
      <mesh position={[0, 0.06, -3.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={materials.promenadePaver}>
        <planeGeometry args={[88, 6.4]} />
      </mesh>
      {[-6.25, 0.25].map((cz, i) => (
        <mesh key={`soc-curb-${i}`} position={[0, 0.07, cz]} receiveShadow material={materials.curbStoneIvory}>
          <boxGeometry args={[88, 0.06, 0.2]} />
        </mesh>
      ))}

      {/* ================================================================= */}
      {/* 4. BIOPHILIC QUADRANGLES & EMERALD LAWN PARTERRES                */}
      {/* ================================================================= */}
      {/* 4 Quadrant Turf Islands */}
      {[
        { x: 17, z: 14, w: 22, d: 18 },    // South-East Quadrangle
        { x: -17, z: 14, w: 22, d: 18 },   // South-West Quadrangle
        { x: 19, z: -17, w: 18, d: 16 },   // North-East Science Quadrangle
        { x: -19, z: -17, w: 18, d: 16 },  // North-West Humanities Quadrangle
      ].map((quad, idx) => (
        <group key={`quad-${idx}`} position={[quad.x, 0, quad.z]}>
          {/* Beveled Perimeter Curb */}
          <mesh position={[0, 0.06, 0]} receiveShadow material={materials.curbStoneIvory}>
            <boxGeometry args={[quad.w, 0.08, quad.d]} />
          </mesh>
          {/* Manicured Emerald Turf */}
          <mesh position={[0, 0.1, 0]} receiveShadow material={materials.emeraldLawn}>
            <boxGeometry args={[quad.w - 0.8, 0.04, quad.d - 0.8]} />
          </mesh>
        </group>
      ))}

      {/* Low Boxwood Hedges */}
      {hedges.map((h, idx) => (
        <mesh key={`hedge-${idx}`} position={[h.x, 0.35, h.z]} castShadow receiveShadow material={materials.hedgeGreen}>
          <boxGeometry args={[h.w, 0.5, h.d]} />
        </mesh>
      ))}

      {/* ================================================================= */}
      {/* 5. CEREMONIAL REFLECTING POOL FEATURE                            */}
      {/* ================================================================= */}
      <group position={[0, 0, 18.5]}>
        {/* Stone Basin Border */}
        <mesh position={[0, 0.1, 0]} receiveShadow material={materials.curbStoneIvory}>
          <boxGeometry args={[9.4, 0.2, 5.4]} />
        </mesh>
        {/* Reflecting Pool Water Surface */}
        <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]} material={materials.reflectingWater}>
          <planeGeometry args={[8.6, 4.6]} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* 6. LOW-POLY CAMPUS LANDSCAPE TREES                               */}
      {/* ================================================================= */}
      {/* Columnar Cypress Trees */}
      {cypressTrees.map((tree, idx) => (
        <group key={`cypress-${idx}`} position={[tree.x, 0, tree.z]}>
          {/* Trunk */}
          <mesh position={[0, 0.8, 0]} material={materials.treeTrunk}>
            <cylinderGeometry args={[0.15, 0.22, 1.6, 8]} />
          </mesh>
          {/* Tiered Columnar Cones */}
          <mesh position={[0, 2.3, 0]} castShadow material={materials.cypressFoliage}>
            <coneGeometry args={[0.9, 2.4, 8]} />
          </mesh>
          <mesh position={[0, 3.8, 0]} castShadow material={materials.cypressFoliage}>
            <coneGeometry args={[0.65, 2.0, 8]} />
          </mesh>
        </group>
      ))}

      {/* Spreading Deciduous Shade Trees */}
      {shadeTrees.map((tree, idx) => (
        <group key={`shade-${idx}`} position={[tree.x, 0, tree.z]} scale={tree.scale}>
          {/* Sturdy Trunk */}
          <mesh position={[0, 1.1, 0]} material={materials.treeTrunk}>
            <cylinderGeometry args={[0.25, 0.38, 2.2, 8]} />
          </mesh>
          {/* Faceted Geodesic Broad Canopy */}
          <mesh position={[0, 3.2, 0]} castShadow material={materials.shadeTreeFoliage}>
            <dodecahedronGeometry args={[1.8, 0]} />
          </mesh>
          <mesh position={[0, 4.3, 0]} castShadow material={materials.shadeTreeFoliage}>
            <dodecahedronGeometry args={[1.2, 0]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

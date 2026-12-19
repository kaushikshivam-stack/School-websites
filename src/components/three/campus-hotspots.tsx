"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CAMPUS_ZONES } from "@/lib/three/campus-zones";
import { CAMPUS_COLORS } from "@/lib/three/campus-config";

interface CampusHotspotsProps {
  activeZoneId: number | null;
  onSelectZone: (id: number) => void;
}

export function CampusHotspots({ activeZoneId, onSelectZone }: CampusHotspotsProps) {
  const halosRef = useRef<(THREE.Mesh | null)[]>([]);

  // Smooth sinusoidal pulse for the horizontal halo rings
  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    const scale = 1 + Math.sin(elapsed * 2.5) * 0.18;
    const opacity = 0.55 + Math.sin(elapsed * 2.5) * 0.3;

    halosRef.current.forEach((halo) => {
      if (halo) {
        halo.scale.set(scale, scale, 1);
        if (halo.material instanceof THREE.MeshBasicMaterial) {
          halo.material.opacity = opacity;
        }
      }
    });
  });

  return (
    <group name="campus-interactive-hotspot-beacons">
      {CAMPUS_ZONES.map((zone, idx) => {
        const isSelected = activeZoneId === zone.id;

        return (
          <group
            key={zone.slug}
            position={zone.hotspotPosition}
            onClick={(e) => {
              e.stopPropagation();
              onSelectZone(zone.id);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            {/* Elegant Vertical Gold Indicator Needle (Pin Stem) */}
            <mesh position={[0, -1.2, 0]}>
              <cylinderGeometry args={[0.08, 0.04, 2.4, 12]} />
              <meshStandardMaterial
                color={CAMPUS_COLORS.champagneGold}
                emissive={CAMPUS_COLORS.champagneGold}
                emissiveIntensity={isSelected ? 0.7 : 0.35}
                roughness={0.2}
                metalness={0.8}
              />
            </mesh>

            {/* Core Gold Beacon Sphere (High-Visibility) */}
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.95, 24, 24]} />
              <meshStandardMaterial
                color={isSelected ? CAMPUS_COLORS.lightGold : CAMPUS_COLORS.champagneGold}
                emissive={CAMPUS_COLORS.champagneGold}
                emissiveIntensity={isSelected ? 0.95 : 0.55}
                roughness={0.15}
                metalness={0.75}
              />
            </mesh>

            {/* Pulsing Horizontal Halo Ring */}
            <mesh
              ref={(el) => {
                halosRef.current[idx] = el;
              }}
              position={[0, 0, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <ringGeometry args={[1.25, 2.0, 32]} />
              <meshBasicMaterial
                color={isSelected ? CAMPUS_COLORS.lightGold : CAMPUS_COLORS.champagneGold}
                side={THREE.DoubleSide}
                transparent
                opacity={0.65}
              />
            </mesh>

            {/* Expanded Invisible Hit Sphere for reliable touch & mouse targeting */}
            <mesh visible={false}>
              <sphereGeometry args={[3.2, 8, 8]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

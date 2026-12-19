"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { CAMERA_CONFIG, type LightingPresetId, LIGHTING_PRESETS } from "@/lib/three/campus-config";
import { CampusEnvironment } from "./campus-environment";
import { CampusBuildings } from "./campus-buildings";
import { CampusHotspots } from "./campus-hotspots";
import { CampusCameraController } from "./campus-camera-controller";

interface CampusSceneProps {
  activeZoneId: number | null;
  onSelectZone: (id: number) => void;
  prefersReducedMotion: boolean;
  enableShadows: boolean;
  recommendedDPR: number;
  resetSignal: number;
  lightingPreset?: LightingPresetId;
  onCameraMoveEnd?: () => void;
  onWebGLError?: () => void;
}

export function CampusScene({
  activeZoneId,
  onSelectZone,
  prefersReducedMotion,
  enableShadows,
  recommendedDPR,
  resetSignal,
  lightingPreset = "daylight",
  onCameraMoveEnd,
  onWebGLError,
}: CampusSceneProps) {
  const initialBg = LIGHTING_PRESETS[lightingPreset]?.background ?? 0x0a1624;

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{
          position: [
            CAMERA_CONFIG.initialPosition.x,
            CAMERA_CONFIG.initialPosition.y,
            CAMERA_CONFIG.initialPosition.z,
          ],
          fov: CAMERA_CONFIG.fov,
          near: CAMERA_CONFIG.near,
          far: CAMERA_CONFIG.far,
        }}
        dpr={recommendedDPR}
        shadows={enableShadows}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
          preserveDrawingBuffer: true,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(initialBg, 1.0);
          const canvas = gl.domElement;
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            console.warn("[CampusScene] WebGL context lost. Switching to fallback.");
            onWebGLError?.();
          });
        }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <color attach="background" args={[initialBg]} />
          <CampusEnvironment
            enableShadows={enableShadows}
            lightingPreset={lightingPreset}
            prefersReducedMotion={prefersReducedMotion}
          />
          <CampusBuildings
            activeZoneId={activeZoneId}
            onSelectZone={onSelectZone}
            lightingPreset={lightingPreset}
            prefersReducedMotion={prefersReducedMotion}
          />
          <CampusHotspots activeZoneId={activeZoneId} onSelectZone={onSelectZone} />
          <CampusCameraController
            activeZoneId={activeZoneId}
            prefersReducedMotion={prefersReducedMotion}
            resetSignal={resetSignal}
            onCameraMoveEnd={onCameraMoveEnd}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

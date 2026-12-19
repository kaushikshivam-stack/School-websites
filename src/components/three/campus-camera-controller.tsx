"use client";

import React, { useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { OrbitControls as DreiOrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { CAMERA_CONFIG } from "@/lib/three/campus-config";
import { CAMPUS_ZONES } from "@/lib/three/campus-zones";

interface CampusCameraControllerProps {
  activeZoneId: number | null;
  prefersReducedMotion: boolean;
  onCameraMoveEnd?: () => void;
  resetSignal?: number;
}

export function CampusCameraController({
  activeZoneId,
  prefersReducedMotion,
  onCameraMoveEnd,
  resetSignal = 0,
}: CampusCameraControllerProps) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const targetCameraPos = useRef<THREE.Vector3 | null>(null);
  const targetLookAt = useRef<THREE.Vector3 | null>(null);
  const isInterpolating = useRef(false);

  // Respond to active zone selection
  useEffect(() => {
    if (activeZoneId !== null) {
      const zone = CAMPUS_ZONES.find((z) => z.id === activeZoneId);
      if (zone) {
        const destPos = new THREE.Vector3(
          zone.cameraPosition.x,
          zone.cameraPosition.y,
          zone.cameraPosition.z
        );
        const destTarget = new THREE.Vector3(
          zone.lookAtTarget.x,
          zone.lookAtTarget.y,
          zone.lookAtTarget.z
        );

        if (prefersReducedMotion) {
          // Immediate jump for reduced-motion users
          camera.position.copy(destPos);
          if (controlsRef.current) {
            controlsRef.current.target.copy(destTarget);
            controlsRef.current.update();
          }
          isInterpolating.current = false;
          onCameraMoveEnd?.();
        } else {
          targetCameraPos.current = destPos;
          targetLookAt.current = destTarget;
          isInterpolating.current = true;
        }
      }
    }
  }, [activeZoneId, prefersReducedMotion, camera, onCameraMoveEnd]);

  // Respond to reset signal
  useEffect(() => {
    if (resetSignal > 0) {
      const destPos = new THREE.Vector3(
        CAMERA_CONFIG.initialPosition.x,
        CAMERA_CONFIG.initialPosition.y,
        CAMERA_CONFIG.initialPosition.z
      );
      const destTarget = new THREE.Vector3(
        CAMERA_CONFIG.initialTarget.x,
        CAMERA_CONFIG.initialTarget.y,
        CAMERA_CONFIG.initialTarget.z
      );

      if (prefersReducedMotion) {
        camera.position.copy(destPos);
        if (controlsRef.current) {
          controlsRef.current.target.copy(destTarget);
          controlsRef.current.update();
        }
        isInterpolating.current = false;
        onCameraMoveEnd?.();
      } else {
        targetCameraPos.current = destPos;
        targetLookAt.current = destTarget;
        isInterpolating.current = true;
      }
    }
  }, [resetSignal, prefersReducedMotion, camera, onCameraMoveEnd]);

  // Frame interpolation loop
  useFrame(() => {
    if (isInterpolating.current && targetCameraPos.current && targetLookAt.current) {
      camera.position.lerp(targetCameraPos.current, CAMERA_CONFIG.transitionSpeed);

      if (controlsRef.current) {
        controlsRef.current.target.lerp(
          targetLookAt.current,
          CAMERA_CONFIG.transitionSpeed
        );
        controlsRef.current.update();
      }

      if (camera.position.distanceTo(targetCameraPos.current) < 0.25) {
        camera.position.copy(targetCameraPos.current);
        if (controlsRef.current) {
          controlsRef.current.target.copy(targetLookAt.current);
          controlsRef.current.update();
        }
        isInterpolating.current = false;
        targetCameraPos.current = null;
        targetLookAt.current = null;
        onCameraMoveEnd?.();
      }
    }
  });

  return (
    <DreiOrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={CAMERA_CONFIG.dampingFactor}
      minDistance={CAMERA_CONFIG.minDistance}
      maxDistance={CAMERA_CONFIG.maxDistance}
      maxPolarAngle={CAMERA_CONFIG.maxPolarAngle}
    />
  );
}

/**
 * EduNova International School - Device & WebGL Capabilities Detection
 * Safely inspects runtime capabilities for responsive rendering, low-power mode, and a11y.
 */

export interface DeviceProfile {
  hasWebGL: boolean;
  isNarrowScreen: boolean;
  prefersReducedMotion: boolean;
  recommendedDPR: number;
  enableShadows: boolean;
}

export function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")) as
      | WebGLRenderingContext
      | WebGL2RenderingContext
      | null;
    const isSupported = Boolean(
      gl &&
        (gl instanceof WebGLRenderingContext ||
          (typeof WebGL2RenderingContext !== "undefined" &&
            gl instanceof WebGL2RenderingContext))
    );
    if (gl && typeof gl.getExtension === "function") {
      const ext = gl.getExtension("WEBGL_lose_context");
      if (ext) ext.loseContext();
    }
    return isSupported;
  } catch {
    return false;
  }
}

export function checkReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

export function getDeviceProfile(): DeviceProfile {
  if (typeof window === "undefined") {
    return {
      hasWebGL: false,
      isNarrowScreen: false,
      prefersReducedMotion: false,
      recommendedDPR: 1,
      enableShadows: false,
    };
  }

  const width = window.innerWidth;
  const isNarrowScreen = width < 360;
  const prefersReducedMotion = checkReducedMotion();
  const hasWebGL = isWebGLAvailable();

  const isMobile = width < 768;
  const recommendedDPR = isMobile
    ? Math.min(window.devicePixelRatio || 1, 1.5)
    : Math.min(window.devicePixelRatio || 1, 2.0);

  const enableShadows = !isMobile && hasWebGL;

  return {
    hasWebGL,
    isNarrowScreen,
    prefersReducedMotion,
    recommendedDPR,
    enableShadows,
  };
}

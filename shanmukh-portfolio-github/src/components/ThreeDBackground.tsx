"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const ThreeDScene = dynamic(() => import("@/components/ThreeDScene"), {
  ssr: false,
});

let cachedWebGLSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedWebGLSupport = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

const noopSubscribe = () => () => {};

export function ThreeDBackground() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const webglSupported = useSyncExternalStore(
    noopSubscribe,
    checkWebGLSupport,
    () => false
  );

  const isMobile = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < 768,
    () => false
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Always-present cinematic gradient foundation & WebGL fallback */}
      <div className="bg-radial-spotlight absolute inset-0" />
      <div className="bg-cinema-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      {/* Subtle ambient glowing orbs */}
      <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#3B82F6]/15 blur-[130px]" />
      <div className="absolute top-1/3 right-1/6 h-[28rem] w-[28rem] rounded-full bg-[#8B5CF6]/15 blur-[150px]" />

      {/* Animated gradient light trails */}
      <div className="animate-light-trail absolute top-1/4 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#3B82F6]/40 to-transparent" />
      <div className="animate-light-trail absolute bottom-1/3 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#8B5CF6]/35 to-transparent [animation-delay:-4s]" />

      {/* Lazy-loaded 3D Canvas when WebGL is supported and motion is allowed */}
      {webglSupported && !prefersReducedMotion && (
        <div className="absolute inset-0 opacity-90">
          <ThreeDScene compact={isMobile} />
        </div>
      )}

      {/* Vignette to preserve crisp text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08090D]/30 via-transparent to-[#08090D]" />
    </div>
  );
}

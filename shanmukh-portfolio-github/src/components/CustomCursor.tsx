"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type CursorVariant = "default" | "interactive" | "view" | "play";

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia("(pointer: fine)").matches,
    () => false
  );
  const enabled = hasFinePointer && !prefersReducedMotion;

  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setVariant("default");
        return;
      }

      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      const customType = cursorTarget?.dataset.cursor as CursorVariant | undefined;

      if (customType === "view" || customType === "play") {
        setVariant(customType);
        return;
      }

      if (target.closest("a, button, [role='button'], input, select")) {
        setVariant("interactive");
        return;
      }

      setVariant("default");
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isExpanded = variant !== "default";
  const label = variant === "view" ? "VIEW" : variant === "play" ? "PLAY" : null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
      style={{ x: cursorX, y: cursorY }}
    >
      <motion.div
        animate={{
          width: label ? 58 : isExpanded ? 40 : 24,
          height: label ? 58 : isExpanded ? 40 : 24,
          borderColor:
            variant === "play"
              ? "rgba(139, 92, 246, 0.9)"
              : isExpanded
                ? "rgba(59, 130, 246, 0.9)"
                : "rgba(255, 255, 255, 0.45)",
          backgroundColor: label
            ? "rgba(23, 27, 58, 0.85)"
            : isExpanded
              ? "rgba(59, 130, 246, 0.14)"
              : "transparent",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="flex items-center justify-center rounded-full border backdrop-blur-xs"
      >
        {label ? (
          <span className="font-display text-[10px] tracking-[0.2em] text-white">
            {label}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
        )}
      </motion.div>
    </motion.div>
  );
}

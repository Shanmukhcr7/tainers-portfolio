"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: AnimatedSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-72px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionSeparator() {
  return (
    <div aria-hidden="true" className="relative mx-auto my-2 h-px max-w-7xl overflow-hidden px-6 lg:px-8">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent" />
      <div className="animate-light-trail absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#8B5CF6]/80 to-transparent" />
    </div>
  );
}

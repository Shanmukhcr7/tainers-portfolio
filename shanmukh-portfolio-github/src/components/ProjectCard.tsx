"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import type { CuratedProject } from "@/types/portfolio";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ProjectCardProps {
  project: CuratedProject;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-5, 5]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const accentColor =
    project.accent === "royal"
      ? "from-[#3B82F6]/20 via-[#3B82F6]/5 to-transparent"
      : "from-[#8B5CF6]/20 via-[#8B5CF6]/5 to-transparent";

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
      }
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3) }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#3B82F6]/20 bg-[#0D101D]/90 p-7 transition-colors duration-300 hover:border-[#8B5CF6]/55 hover:shadow-[0_24px_60px_-20px_rgba(59,130,246,0.35)]"
    >
      {/* Subtle directional accent glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br ${accentColor} opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/25 bg-[#171B3A]/70 px-3 py-1 font-display text-xs tracking-[0.14em] text-[#3B82F6] uppercase">
            <Layers className="h-3 w-3" />
            {project.category}
          </span>
          <span className="font-display text-xs tracking-[0.2em] text-white/35">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#3B82F6] sm:text-2xl">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-white/70 sm:text-[15px]">
            {project.description}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/75"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6] transition-all hover:bg-[#3B82F6] hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

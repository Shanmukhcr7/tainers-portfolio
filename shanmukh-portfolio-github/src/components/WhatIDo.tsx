"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bot,
  Clapperboard,
  Code2,
  Cpu,
  GraduationCap,
  Sparkles,
  UserCheck,
  Wand2,
} from "lucide-react";
import { disciplines } from "@/config/projects";
import { AnimatedSection } from "@/components/AnimatedSection";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const ICONS = [
  Clapperboard,
  Wand2,
  Sparkles,
  UserCheck,
  Bot,
  Code2,
  Cpu,
  GraduationCap,
];

export function WhatIDo() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !gridRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".discipline-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="mb-14 max-w-2xl space-y-3">
          <span className="font-display text-xs tracking-[0.25em] text-[#8B5CF6] uppercase">
            Capabilities & Craft
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            What I Do
          </h2>
          <p className="text-sm leading-relaxed text-white/65 sm:text-base">
            Bridging directorial storytelling, generative AI pipelines, automation engineering, and practical education.
          </p>
        </AnimatedSection>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {disciplines.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.id}
                className="discipline-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#3B82F6]/20 bg-[#0D101D]/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/55 hover:bg-[#171B3A]/45 hover:shadow-[0_20px_50px_-18px_rgba(139,92,246,0.4)]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 text-[#3B82F6] transition-colors group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-sm tracking-[0.2em] text-white/30 group-hover:text-[#8B5CF6]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {item.focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

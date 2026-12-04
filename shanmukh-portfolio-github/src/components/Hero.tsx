"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowDownRight, Film, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ThreeDBackground } from "@/components/ThreeDBackground";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <ThreeDBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl space-y-7">
          {/* Philosophy / Tagline Eyebrow */}
          <div className="hero-reveal inline-flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/75 px-4 py-1.5 font-display text-xs tracking-[0.22em] text-[#3B82F6] uppercase backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
              {siteConfig.hero.tagline}
            </span>
            <span className="font-display text-xs tracking-[0.2em] text-white/50 uppercase">
              {siteConfig.brand.philosophy}
            </span>
          </div>

          {/* Main Oversized Heading */}
          <div className="hero-reveal space-y-3">
            <h1 className="text-5xl leading-[1.03] font-bold tracking-tight text-white sm:text-7xl lg:text-[5.25rem]">
              Hi, I&apos;m{" "}
              <span className="text-brand-gradient drop-shadow-[0_0_32px_rgba(59,130,246,0.35)]">
                Shanmukh
              </span>
              .
            </h1>
            <p className="font-display text-xl tracking-[0.06em] text-white/90 sm:text-2xl lg:text-[1.75rem]">
              {siteConfig.hero.supporting}
            </p>
          </div>

          {/* Description */}
          <p className="hero-reveal max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {siteConfig.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="hero-reveal flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#featured-work"
              className="bg-brand-gradient glow-royal group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:scale-[1.03]"
            >
              <Film className="h-4 w-4" />
              <span>{siteConfig.hero.primaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <Link
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/45 px-7 py-3.5 text-sm font-medium tracking-wide text-white/90 backdrop-blur-md transition-all duration-300 hover:border-[#8B5CF6]/70 hover:bg-[#171B3A]/80 hover:text-white"
            >
              <span>{siteConfig.hero.secondaryCta.label}</span>
            </Link>
          </div>

          {/* Quick Showcase Jump Links */}
          <div className="hero-reveal flex flex-wrap items-center gap-6 pt-6 text-xs text-white/50">
            <Link
              href="/photos"
              className="font-display tracking-[0.2em] uppercase transition-colors hover:text-[#3B82F6]"
            >
              01 / Visual Gallery
            </Link>
            <Link
              href="/videos"
              className="font-display tracking-[0.2em] uppercase transition-colors hover:text-[#8B5CF6]"
            >
              02 / Cinema & AI Reels
            </Link>
            <Link
              href="/about"
              className="font-display tracking-[0.2em] uppercase transition-colors hover:text-white"
            >
              03 / Journey & Initiatives
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="font-display text-[10px] tracking-[0.28em] text-white/40 uppercase">
          Scroll
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6] to-transparent" />
      </motion.div>
    </section>
  );
}

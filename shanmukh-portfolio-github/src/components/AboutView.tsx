"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clapperboard, Compass, Cpu, GraduationCap, Sparkles } from "lucide-react";
import type { AssetItem } from "@/types/portfolio";
import { siteConfig } from "@/config/site";
import {
  curatedProjects,
  journeyMilestones,
  skillCategories,
} from "@/config/projects";
import { AnimatedSection, SectionSeparator } from "@/components/AnimatedSection";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactSection } from "@/components/ContactSection";

interface AboutViewProps {
  profileImage?: AssetItem;
}

export function AboutView({ profileImage }: AboutViewProps) {
  return (
    <div className="relative pt-32 sm:pt-40">
      {/* Ambient Hero Spotlight */}
      <div
        aria-hidden="true"
        className="bg-radial-spotlight pointer-events-none absolute top-0 right-0 left-0 h-[520px]"
      />

      {/* Intro & Portrait */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/70 px-4 py-1.5 font-display text-xs tracking-[0.22em] text-[#3B82F6] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
              {siteConfig.brand.philosophy}
            </div>

            <h1 className="text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-6xl">
              About{" "}
              <span className="text-brand-gradient">Shanmukh</span>
            </h1>

            <p className="font-display text-lg tracking-[0.06em] text-white/85 sm:text-xl">
              {siteConfig.brand.role}
            </p>

            <div className="space-y-4 text-base leading-relaxed text-white/75 sm:text-lg">
              <p>
                Shanmukh is an AI-focused creator, filmmaker, technology enthusiast, educator, and developer passionate about exploring the possibilities of artificial intelligence.
              </p>
              <p>
                His work focuses on combining creativity and technology to build innovative digital experiences across AI filmmaking, AI-generated visuals, visual effects, character creation, content production, automation, AI agents, and web development.
              </p>
              <p>
                He is also passionate about teaching emerging AI technologies and helping students, creators, and professionals understand how to use modern AI tools in practical real-world workflows.
              </p>
            </div>
          </motion.div>

          {/* Portrait / Placeholder Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border border-[#3B82F6]/30 bg-gradient-to-b from-[#171B3A]/60 to-[#08090D] p-3 shadow-[0_30px_90px_-24px_rgba(59,130,246,0.4)]">
              {profileImage ? (
                <div className="relative overflow-hidden rounded-[1.5rem] bg-[#08090D]">
                  <Image
                    src={profileImage.src}
                    alt={profileImage.title || "Shanmukh portrait"}
                    width={profileImage.width ?? 900}
                    height={profileImage.height ?? 1100}
                    unoptimized
                    priority
                    className="h-auto w-full object-contain"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-between overflow-hidden rounded-[1.5rem] bg-[#08090D] p-8 text-center">
                  <div
                    aria-hidden="true"
                    className="bg-cinema-grid absolute inset-0 opacity-70"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#3B82F6]/25 to-[#8B5CF6]/25 blur-3xl"
                  />

                  <div className="relative z-10 flex w-full items-center justify-between text-[11px] text-white/45">
                    <span className="font-display tracking-[0.2em] uppercase">
                      FRAME // 01
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-display tracking-[0.18em] text-[#3B82F6] uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                      DIRECTOR
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#3B82F6]/45 bg-[#171B3A]/70 shadow-[0_0_50px_-10px_rgba(139,92,246,0.65)]">
                      <span className="text-brand-gradient font-display text-4xl font-bold tracking-[0.12em]">
                        S
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-lg tracking-[0.26em] text-white">
                        {siteConfig.brand.name}
                      </p>
                      <p className="text-xs text-white/55">
                        {siteConfig.brand.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="relative z-10 max-w-xs text-[11px] leading-relaxed text-white/45">
                    Add a portrait image to{" "}
                    <code className="text-[#3B82F6]">public/assets/profile/</code>{" "}
                    and rebuild to display it here automatically.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Two Core Initiatives Highlight */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatedSection>
            <div className="h-full rounded-3xl border border-[#3B82F6]/25 bg-[#171B3A]/35 p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-[#3B82F6]/15 text-[#3B82F6]">
                <Clapperboard className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold text-white sm:text-2xl">
                Shanmukh AI Film Makers
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                Through Shanmukh AI Film Makers, he explores AI-powered creative production and provides practical training in AI filmmaking, video generation, image generation, character design, visual effects, and creative automation.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="h-full rounded-3xl border border-[#8B5CF6]/25 bg-[#171B3A]/35 p-8">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 text-[#8B5CF6]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold text-white sm:text-2xl">
                KidLearners
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                He is also building KidLearners, an education-focused initiative designed to introduce students to artificial intelligence and emerging technologies through practical learning experiences.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <SectionSeparator />

      {/* Technical Interests & Skills */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <AnimatedSection className="mb-12 max-w-2xl space-y-3">
          <span className="font-display text-xs tracking-[0.25em] text-[#3B82F6] uppercase">
            Technical Interests & Stack
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Creative & Engineering Domains
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {skillCategories.map((group, idx) => (
            <AnimatedSection key={group.title} delay={idx * 0.08}>
              <div className="h-full rounded-3xl border border-[#3B82F6]/20 bg-[#0D101D] p-7">
                <div className="mb-5 flex items-center gap-2.5">
                  <Cpu className="h-4 w-4 text-[#8B5CF6]" />
                  <h3 className="text-base font-semibold text-white">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#3B82F6]/20 bg-[#171B3A]/55 px-3.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#8B5CF6]/60 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <SectionSeparator />

      {/* Journey Timeline */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <AnimatedSection className="mb-14 max-w-2xl space-y-3">
          <span className="font-display text-xs tracking-[0.25em] text-[#8B5CF6] uppercase">
            Evolution
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Creative & Technical Journey
          </h2>
        </AnimatedSection>

        <div className="relative space-y-6 border-l border-[#3B82F6]/30 pl-6 sm:pl-10">
          {journeyMilestones.map((item, idx) => (
            <AnimatedSection key={item.title} delay={idx * 0.07}>
              <div className="relative rounded-3xl border border-[#3B82F6]/20 bg-[#0D101D] p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[33px] flex h-4 w-4 items-center justify-center rounded-full border border-[#3B82F6] bg-[#08090D] sm:-left-[49px]"
                >
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
                </span>
                <div className="flex items-center gap-2 font-display text-xs tracking-[0.2em] text-[#3B82F6] uppercase">
                  <Compass className="h-3.5 w-3.5" />
                  {item.phase}
                </div>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70 sm:text-base">
                  {item.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <SectionSeparator />

      {/* Selected Projects & Experiences (Full List of 8) */}
      <section id="projects" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <AnimatedSection className="mb-14 max-w-2xl space-y-3">
          <span className="font-display text-xs tracking-[0.25em] text-[#3B82F6] uppercase">
            Projects, Initiatives & Experiments
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected Projects and Experiences
          </h2>
          <p className="text-sm leading-relaxed text-white/65 sm:text-base">
            A curated catalog of technical builds, educational initiatives, and applied AI experiments.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {curatedProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}

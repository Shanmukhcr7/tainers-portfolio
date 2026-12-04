"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { getActiveSocialLinks, siteConfig } from "@/config/site";
import { SocialIconLink } from "@/components/SocialIconLink";
import { AnimatedSection } from "@/components/AnimatedSection";

export function ContactSection() {
  const activeSocials = getActiveSocialLinks();
  const [showNote, setShowNote] = useState(false);

  const emailLink = activeSocials.find((s) => s.id === "email");

  return (
    <section
      id="connect"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#3B82F6]/25 bg-gradient-to-br from-[#171B3A]/75 via-[#0D101D] to-[#08090D] p-8 sm:p-14 lg:p-20">
            {/* Ambient radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#8B5CF6]/20 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#3B82F6]/20 blur-[110px]"
            />

            <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3.5 py-1 font-display text-xs tracking-[0.2em] text-[#3B82F6] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  {siteConfig.brand.philosophy}
                </div>

                <h2 className="text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl">
                  {siteConfig.closing.heading}
                </h2>

                <p className="text-base leading-relaxed text-white/70 sm:text-lg">
                  {siteConfig.closing.subheading}
                </p>
              </div>

              <div className="flex flex-col items-start gap-5 lg:items-end">
                {emailLink ? (
                  <a
                    href={emailLink.href}
                    className="bg-brand-gradient glow-royal inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-transform duration-300 hover:scale-[1.03]"
                  >
                    <span>{siteConfig.closing.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : activeSocials.length > 0 ? (
                  <a
                    href={activeSocials[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-gradient glow-royal inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-transform duration-300 hover:scale-[1.03]"
                  >
                    <span>{siteConfig.closing.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowNote((prev) => !prev)}
                    className="bg-brand-gradient glow-royal inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-transform duration-300 hover:scale-[1.03]"
                  >
                    <span>{siteConfig.closing.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                )}

                {activeSocials.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {activeSocials.map((link) => (
                      <SocialIconLink key={link.id} link={link} showLabel />
                    ))}
                  </div>
                ) : (
                  showNote && (
                    <div className="flex items-start gap-2 rounded-2xl border border-[#3B82F6]/25 bg-[#08090D]/80 px-4 py-3 text-xs text-white/75">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
                      <span>
                        Add your Email, LinkedIn, GitHub, Instagram, or YouTube URLs in{" "}
                        <code className="text-[#3B82F6]">src/config/site.ts</code> to activate direct connect links.
                      </span>
                    </div>
                  )
                )}

                <Link
                  href="/about"
                  className="text-xs font-medium tracking-wider text-white/55 uppercase transition-colors hover:text-white"
                >
                  Read full story & initiatives →
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

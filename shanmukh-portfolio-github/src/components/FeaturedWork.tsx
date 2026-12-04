"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Film, FolderOpen, Image as ImageIcon, Play } from "lucide-react";
import type { AssetItem } from "@/types/portfolio";
import { Lightbox } from "@/components/Lightbox";
import { AnimatedSection } from "@/components/AnimatedSection";

interface FeaturedWorkProps {
  items: AssetItem[];
}

export function FeaturedWork({ items }: FeaturedWorkProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="featured-work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <span className="font-display text-xs tracking-[0.25em] text-[#3B82F6] uppercase">
              Automated Showcase
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Featured Work
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Dynamically discovered from local portfolio assets across photography, AI filmmaking, and creative experiments.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/photos"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
            >
              <span>All Photos</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/videos"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-[#8B5CF6]/60 hover:text-white"
            >
              <span>All Videos</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </AnimatedSection>

        {items.length === 0 ? (
          <AnimatedSection>
            <div className="rounded-3xl border border-dashed border-[#3B82F6]/30 bg-[#171B3A]/20 p-10 text-center sm:p-16">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-[#171B3A]/60 text-[#3B82F6]">
                <FolderOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-white">
                Ready for Your Visuals & Films
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/65">
                Add images or videos to{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#3B82F6]">
                  public/assets/projects/
                </code>
                ,{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#3B82F6]">
                  public/assets/photos/
                </code>
                , or{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#3B82F6]">
                  public/assets/videos/
                </code>{" "}
                and run{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#8B5CF6]">
                  npm run generate-assets
                </code>{" "}
                (or rebuild) to populate Featured Work automatically.
              </p>
            </div>
          </AnimatedSection>
        ) : (
          <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }}
                className="group relative break-inside-avoid overflow-hidden rounded-3xl border border-[#3B82F6]/20 bg-[#0D101D] transition-all duration-300 hover:border-[#8B5CF6]/55 hover:shadow-[0_24px_60px_-20px_rgba(59,130,246,0.35)]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  data-cursor={item.mediaType === "video" ? "play" : "view"}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <div className="relative w-full overflow-hidden bg-[#08090D]">
                    {item.mediaType === "image" ? (
                      <Image
                        src={item.src}
                        alt={item.title}
                        width={item.width ?? 1200}
                        height={item.height ?? 900}
                        unoptimized
                        className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : item.thumbnail ? (
                      <div className="relative aspect-video w-full">
                        <Image
                          src={item.thumbnail}
                          alt={item.title}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-[#08090D]/35">
                          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#171B3A]/80 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                            <Play className="ml-0.5 h-5 w-5 fill-white" />
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative aspect-video w-full bg-[#08090D]">
                        <video
                          src={item.src}
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-[#08090D]/30">
                          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#171B3A]/80 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                            <Play className="ml-0.5 h-5 w-5 fill-white" />
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-display text-xs tracking-[0.16em] text-[#3B82F6] uppercase">
                        {item.mediaType === "video" ? (
                          <Film className="h-3 w-3" />
                        ) : (
                          <ImageIcon className="h-3 w-3" />
                        )}
                        {item.category}
                      </span>
                      <span className="text-xs text-white/40 transition-colors group-hover:text-white/80">
                        Preview →
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-white transition-colors group-hover:text-[#3B82F6]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="line-clamp-2 text-sm text-white/65">
                        {item.description}
                      </p>
                    )}
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}

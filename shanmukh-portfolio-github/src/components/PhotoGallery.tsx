"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Expand, FolderOpen } from "lucide-react";
import type { AssetItem } from "@/types/portfolio";
import { getUniqueCategories } from "@/lib/assets";
import { Lightbox } from "@/components/Lightbox";
import { AnimatedSection } from "@/components/AnimatedSection";

interface PhotoGalleryProps {
  photos: AssetItem[];
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});

  const categories = useMemo(
    () => getUniqueCategories(photos, ["All"]),
    [photos]
  );

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === "All") return photos;
    return photos.filter((item) => item.category === selectedCategory);
  }, [photos, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Category Filter Bar */}
      {photos.length > 0 && (
        <div
          role="tablist"
          aria-label="Filter photos by category"
          className="flex flex-wrap items-center gap-2.5"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all ${
                  active
                    ? "bg-brand-gradient text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.6)]"
                    : "border border-white/15 bg-[#0D101D] text-white/65 hover:border-[#3B82F6]/50 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {photos.length === 0 ? (
        <AnimatedSection>
          <div className="rounded-3xl border border-dashed border-[#3B82F6]/30 bg-[#171B3A]/20 p-12 text-center sm:p-20">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#3B82F6]/30 bg-[#171B3A]/60 text-[#3B82F6]">
              <Camera className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-semibold text-white">
              No Photos Discovered Yet
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/65">
              Drop `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` files into{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#3B82F6]">
                public/assets/photos/
              </code>{" "}
              (or organized subfolders like{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#8B5CF6]">
                public/assets/photos/ai-character-design/
              </code>
              ) and run{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#3B82F6]">
                npm run generate-assets
              </code>
              .
            </p>
          </div>
        </AnimatedSection>
      ) : filteredPhotos.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#0D101D] p-12 text-center">
          <FolderOpen className="mx-auto mb-3 h-7 w-7 text-white/40" />
          <p className="text-sm text-white/65">
            No images match the &ldquo;{selectedCategory}&rdquo; category.
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, index) => {
            const isLoaded = Boolean(loadedIds[photo.id]);
            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.25) }}
                className="group relative break-inside-avoid overflow-hidden rounded-3xl border border-[#3B82F6]/20 bg-[#0D101D] transition-all duration-300 hover:border-[#8B5CF6]/55 hover:shadow-[0_24px_60px_-20px_rgba(59,130,246,0.35)]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  data-cursor="view"
                  aria-label={`Open ${photo.title} in lightbox`}
                  className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <div className="relative w-full overflow-hidden bg-[#08090D]">
                    {!isLoaded && (
                      <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#171B3A]/40 to-[#08090D]" />
                    )}
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      width={photo.width ?? 1200}
                      height={photo.height ?? 900}
                      unoptimized
                      loading="lazy"
                      onLoad={() =>
                        setLoadedIds((prev) => ({ ...prev, [photo.id]: true }))
                      }
                      className={`h-auto w-full object-contain transition-all duration-700 ease-out group-hover:scale-[1.03] ${
                        isLoaded ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    {/* Subtle hover overlay */}
                    <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="space-y-1 pr-3">
                        <span className="font-display text-[11px] tracking-[0.18em] text-[#3B82F6] uppercase">
                          {photo.category}
                        </span>
                        <h3 className="text-base font-medium text-white">
                          {photo.title}
                        </h3>
                        {photo.description && (
                          <p className="line-clamp-2 text-xs text-white/70">
                            {photo.description}
                          </p>
                        )}
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#171B3A]/80 text-white backdrop-blur-md">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </button>

                <figcaption className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 sm:hidden">
                  <div>
                    <p className="font-display text-[11px] tracking-[0.16em] text-[#3B82F6] uppercase">
                      {photo.category}
                    </p>
                    <p className="text-sm font-medium text-white">{photo.title}</p>
                  </div>
                  <Expand className="h-4 w-4 text-white/50" />
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      )}

      <Lightbox
        items={filteredPhotos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </div>
  );
}

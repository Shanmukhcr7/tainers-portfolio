"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AlertCircle, Film, Loader2, Play } from "lucide-react";
import type { AssetItem } from "@/types/portfolio";
import { videoCategories } from "@/config/projects";
import { getUniqueCategories } from "@/lib/assets";
import { Lightbox } from "@/components/Lightbox";
import { AnimatedSection } from "@/components/AnimatedSection";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface VideoCardProps {
  video: AssetItem;
  index: number;
  onOpen: () => void;
}

function VideoCard({ video, index, onOpen }: VideoCardProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleMouseEnter = () => {
    if (prefersReducedMotion || hasError || !videoRef.current) return;
    if (window.matchMedia("(hover: hover)").matches) {
      videoRef.current.play().catch(() => {
        // Ignore browser autoplay prevention on hover
      });
    }
  };

  const handleMouseLeave = () => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group overflow-hidden rounded-3xl border border-[#3B82F6]/20 bg-[#0D101D] transition-all duration-300 hover:border-[#8B5CF6]/55 hover:shadow-[0_24px_60px_-20px_rgba(139,92,246,0.35)]"
    >
      <button
        type="button"
        onClick={onOpen}
        data-cursor="play"
        aria-label={`Play ${video.title}`}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
      >
        <div className="relative flex min-h-[210px] w-full items-center justify-center overflow-hidden bg-[#08090D]">
          {video.thumbnail && (
            <Image
              src={video.thumbnail}
              alt={`${video.title} thumbnail`}
              fill
              unoptimized
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          )}

          {!hasError ? (
            <video
              ref={videoRef}
              src={video.src}
              poster={video.thumbnail}
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedMetadata={() => setIsLoading(false)}
              onLoadedData={() => setIsLoading(false)}
              onError={() => {
                setIsLoading(false);
                setHasError(true);
              }}
              className={`relative z-10 h-auto max-h-[420px] w-full object-contain transition-opacity duration-300 ${
                video.thumbnail ? "opacity-0 group-hover:opacity-100" : "opacity-90 group-hover:opacity-100"
              }`}
            />
          ) : (
            <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
              <AlertCircle className="h-6 w-6 text-[#8B5CF6]" />
              <p className="text-xs font-medium text-white/85">
                Preview unavailable for {video.extension.toUpperCase()} in this browser
              </p>
              <p className="max-w-xs text-[11px] text-white/55">
                Convert `.mov` files to H.264 `.mp4` or `.webm` for universal web playback.
              </p>
            </div>
          )}

          {isLoading && !video.thumbnail && !hasError && (
            <div
              aria-label="Loading video preview"
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#08090D]/60"
            >
              <Loader2 className="h-6 w-6 animate-spin text-[#3B82F6]" />
            </div>
          )}

          {/* Custom Play Button Overlay */}
          {!hasError && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#08090D]/25 transition-colors group-hover:bg-[#08090D]/10">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#3B82F6]/45 bg-[#171B3A]/80 text-white shadow-[0_0_32px_rgba(59,130,246,0.4)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-[#8B5CF6]">
                <Play className="ml-0.5 h-6 w-6 fill-white" />
              </span>
            </div>
          )}

          {/* Format Badge */}
          <span className="pointer-events-none absolute top-3.5 right-3.5 z-20 rounded-full border border-white/15 bg-[#08090D]/75 px-2.5 py-0.5 font-display text-[10px] tracking-[0.18em] text-white/75 uppercase backdrop-blur-md">
            {video.extension}
          </span>
        </div>

        <div className="space-y-2 p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-display text-xs tracking-[0.18em] text-[#8B5CF6] uppercase">
              <Film className="h-3.5 w-3.5" />
              {video.category}
            </span>
            {video.needsTranscodeHint && (
              <span className="text-[11px] text-white/45">
                {video.extension.toUpperCase()} (Browser Codec)
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-[#3B82F6]">
            {video.title}
          </h3>

          {video.description && (
            <p className="line-clamp-2 text-sm leading-relaxed text-white/65">
              {video.description}
            </p>
          )}
        </div>
      </button>
    </motion.article>
  );
}

interface VideoGalleryProps {
  videos: AssetItem[];
}

export function VideoGallery({ videos }: VideoGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => getUniqueCategories(videos, videoCategories),
    [videos]
  );

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "All") return videos;
    return videos.filter((item) => item.category === selectedCategory);
  }, [videos, selectedCategory]);

  const hasLegacyFormat = useMemo(
    () =>
      videos.some((v) =>
        ["mov", "mkv", "avi"].includes(v.extension.toLowerCase())
      ),
    [videos]
  );

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter videos by category"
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
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all ${
                active
                  ? "bg-brand-gradient text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.6)]"
                  : "border border-white/15 bg-[#0D101D] text-white/65 hover:border-[#8B5CF6]/55 hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {hasLegacyFormat && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#8B5CF6]/30 bg-[#171B3A]/40 px-5 py-4 text-xs leading-relaxed text-white/75">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
          <p>
            <strong>Video Compatibility Notice:</strong> Formats such as `.mov`, `.mkv`, or `.avi` only play in browsers that natively support their codec. For consistent playback across Chrome, Firefox, Edge, and mobile browsers, convert them to H.264 `.mp4` or `.webm`.
          </p>
        </div>
      )}

      {/* Empty State */}
      {videos.length === 0 ? (
        <AnimatedSection>
          <div className="rounded-3xl border border-dashed border-[#8B5CF6]/30 bg-[#171B3A]/20 p-12 text-center sm:p-20">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8B5CF6]/30 bg-[#171B3A]/60 text-[#8B5CF6]">
              <Film className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-semibold text-white">
              Cinema Vault Ready for Uploads
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
              Drop `.mp4` or `.webm` videos into{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#3B82F6]">
                public/assets/videos/
              </code>{" "}
              (or category subfolders like{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#8B5CF6]">
                public/assets/videos/ai-films/
              </code>{" "}
              and matching thumbnails in{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#3B82F6]">
                public/assets/thumbnails/
              </code>
              ) and run{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#8B5CF6]">
                npm run generate-assets
              </code>
              .
            </p>
          </div>
        </AnimatedSection>
      ) : filteredVideos.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#0D101D] p-12 text-center">
          <Film className="mx-auto mb-3 h-7 w-7 text-white/40" />
          <p className="text-sm text-white/65">
            No videos found in the &ldquo;{selectedCategory}&rdquo; category yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((video, index) => (
            <VideoCard
              key={video.id}
              video={video}
              index={index}
              onOpen={() => setActiveIndex(index)}
            />
          ))}
        </div>
      )}

      <Lightbox
        items={filteredVideos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </div>
  );
}

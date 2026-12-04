"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, X } from "lucide-react";
import type { AssetItem } from "@/types/portfolio";

interface LightboxProps {
  items: AssetItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const [errorSrc, setErrorSrc] = useState<string | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;
  const videoError = Boolean(activeItem && errorSrc === activeItem.src);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && items.length > 1 && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft" && items.length > 1 && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#08090D]/92 p-4 backdrop-blur-2xl sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-5 right-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/70 text-white transition-colors hover:border-[#3B82F6] hover:text-[#3B82F6]"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Navigation Arrows */}
          {items.length > 1 && activeIndex !== null && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex - 1 + items.length) % items.length);
                }}
                aria-label="Previous item"
                className="absolute top-1/2 left-4 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/75 text-white transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]/20 sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex + 1) % items.length);
                }}
                aria-label="Next item"
                className="absolute top-1/2 right-4 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/75 text-white transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]/20 sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#3B82F6]/25 bg-[#0D101D] shadow-[0_30px_100px_-20px_rgba(59,130,246,0.35)]"
          >
            {/* Media Frame */}
            <div className="relative flex max-h-[70vh] min-h-[260px] w-full items-center justify-center bg-[#08090D] p-2 sm:p-4">
              {activeItem.mediaType === "video" ? (
                videoError ? (
                  <div className="flex max-w-md flex-col items-center gap-3 p-8 text-center">
                    <Film className="h-10 w-10 text-[#8B5CF6]" />
                    <p className="text-base font-medium text-white">
                      This browser cannot decode `{activeItem.extension.toUpperCase()}` video directly.
                    </p>
                    <p className="text-sm text-white/65">
                      For universal playback across Chrome, Edge, Firefox, and mobile browsers, convert `.mov` files to H.264 `.mp4` or `.webm`.
                    </p>
                  </div>
                ) : (
                  <video
                    key={activeItem.src}
                    src={activeItem.src}
                    poster={activeItem.thumbnail}
                    controls
                    autoPlay
                    playsInline
                    onError={() => setErrorSrc(activeItem.src)}
                    className="max-h-[66vh] w-auto max-w-full rounded-2xl object-contain"
                  />
                )
              ) : (
                <Image
                  src={activeItem.src}
                  alt={activeItem.title}
                  width={activeItem.width ?? 1600}
                  height={activeItem.height ?? 1000}
                  unoptimized
                  className="max-h-[66vh] w-auto max-w-full rounded-2xl object-contain"
                />
              )}
            </div>

            {/* Caption & Metadata Bar */}
            <div className="flex flex-col justify-between gap-4 border-t border-white/10 bg-[#0D101D] px-6 py-5 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2.5 py-0.5 font-display text-xs tracking-wider text-[#3B82F6] uppercase">
                    {activeItem.mediaType === "video" ? (
                      <Film className="h-3 w-3" />
                    ) : (
                      <ImageIcon className="h-3 w-3" />
                    )}
                    {activeItem.category}
                  </span>
                  {activeItem.year && (
                    <span className="font-display text-xs text-white/45">
                      {activeItem.year}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-medium text-white sm:text-xl">
                  {activeItem.title}
                </h3>
                {activeItem.description && (
                  <p className="max-w-2xl text-sm text-white/65">
                    {activeItem.description}
                  </p>
                )}
              </div>

              {items.length > 1 && activeIndex !== null && (
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous item"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#3B82F6] sm:hidden"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-display text-xs tracking-[0.2em] text-white/55">
                    {activeIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    aria-label="Next item"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-[#3B82F6] sm:hidden"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ContactSection } from "@/components/ContactSection";
import { SectionSeparator } from "@/components/AnimatedSection";
import { getPhotos } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Photos & Visual Creations",
  description:
    "Photography, AI character design, concept art, and visual creations by Shanmukh.",
  openGraph: {
    title: "Photos & Visual Creations | SHANMUKH",
    description:
      "Responsive visual gallery showcasing photography, AI character design, and generative concept art by Shanmukh.",
  },
};

export default function PhotosPage() {
  const photos = getPhotos();

  return (
    <div className="relative pt-32 sm:pt-40">
      <div
        aria-hidden="true"
        className="bg-radial-spotlight pointer-events-none absolute top-0 right-0 left-0 h-[440px]"
      />

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="mb-12 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/70 px-4 py-1.5 font-display text-xs tracking-[0.22em] text-[#3B82F6] uppercase">
            <Camera className="h-3.5 w-3.5" />
            Visual Archive
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Photos &{" "}
            <span className="text-brand-gradient">Visual Creations</span>
          </h1>
          <p className="text-base leading-relaxed text-white/70 sm:text-lg">
            Curated photography, AI character studies, and generative concept frames — automatically loaded from{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-[#3B82F6]">
              public/assets/photos/
            </code>{" "}
            with original aspect ratios preserved.
          </p>
        </div>

        <PhotoGallery photos={photos} />
      </section>

      <SectionSeparator />
      <ContactSection />
    </div>
  );
}

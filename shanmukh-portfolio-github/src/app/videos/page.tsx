import type { Metadata } from "next";
import { Clapperboard } from "lucide-react";
import { VideoGallery } from "@/components/VideoGallery";
import { ContactSection } from "@/components/ContactSection";
import { SectionSeparator } from "@/components/AnimatedSection";
import { getVideos } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Videos & AI Filmmaking",
  description:
    "AI films, commercials, AI VFX, character videos, UGC, creative experiments, and educational content by Shanmukh.",
  openGraph: {
    title: "Videos & AI Filmmaking | SHANMUKH",
    description:
      "Cinematic video portfolio featuring AI filmmaking, AI VFX, commercials, and experiments by Shanmukh.",
  },
};

export default function VideosPage() {
  const videos = getVideos();

  return (
    <div className="relative pt-32 sm:pt-40">
      <div
        aria-hidden="true"
        className="bg-radial-spotlight pointer-events-none absolute top-0 right-0 left-0 h-[440px]"
      />

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="mb-12 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#171B3A]/70 px-4 py-1.5 font-display text-xs tracking-[0.22em] text-[#8B5CF6] uppercase">
            <Clapperboard className="h-3.5 w-3.5" />
            Cinema & Motion Reel
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Videos &{" "}
            <span className="text-brand-gradient">AI Filmmaking</span>
          </h1>
          <p className="text-base leading-relaxed text-white/70 sm:text-lg">
            AI films, commercials, visual effects, character reels, and creative experiments — automatically discovered from{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-[#8B5CF6]">
              public/assets/videos/
            </code>
            .
          </p>
        </div>

        <VideoGallery videos={videos} />
      </section>

      <SectionSeparator />
      <ContactSection />
    </div>
  );
}

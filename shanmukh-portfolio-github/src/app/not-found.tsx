import Link from "next/link";
import { ArrowLeft, Film } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-6 pt-24 pb-20">
      <div
        aria-hidden="true"
        className="bg-radial-spotlight pointer-events-none absolute inset-0"
      />
      <div className="relative z-10 max-w-xl space-y-6 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/70 px-4 py-1.5 font-display text-xs tracking-[0.24em] text-[#3B82F6] uppercase">
          <Film className="h-3.5 w-3.5 text-[#8B5CF6]" />
          Scene Not Found // 404
        </div>

        <h1 className="text-brand-gradient font-display text-7xl font-bold tracking-tight sm:text-8xl">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-white sm:text-3xl">
          This frame isn&apos;t in the final cut.
        </h2>

        <p className="text-sm leading-relaxed text-white/65 sm:text-base">
          The page you&apos;re looking for may have moved or doesn&apos;t exist. Return to the main showcase or explore photos, videos, and projects.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="bg-brand-gradient glow-royal inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/videos"
            className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/45 px-6 py-3 text-sm font-medium text-white/85 transition-colors hover:border-[#8B5CF6] hover:text-white"
          >
            Explore Videos
          </Link>
        </div>

        <p className="pt-4 font-display text-xs tracking-[0.24em] text-white/40 uppercase">
          {siteConfig.brand.name} — {siteConfig.brand.tagline}
        </p>
      </div>
    </section>
  );
}

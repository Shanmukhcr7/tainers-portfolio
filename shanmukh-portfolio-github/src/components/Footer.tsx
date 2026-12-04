import Link from "next/link";
import { getActiveSocialLinks, siteConfig } from "@/config/site";
import { SocialIconLink } from "@/components/SocialIconLink";

export function Footer() {
  const activeSocials = getActiveSocialLinks();

  return (
    <footer className="relative border-t border-[#3B82F6]/15 bg-[#08090D]">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6]" />
              <span className="font-display text-lg tracking-[0.24em] text-white">
                {siteConfig.brand.name}
              </span>
            </div>
            <p className="text-sm text-white/60">
              {siteConfig.brand.philosophy} —{" "}
              <span className="font-display tracking-[0.16em] text-[#3B82F6]">
                {siteConfig.brand.tagline}
              </span>
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-6 text-sm">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white/65 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {activeSocials.length > 0 && (
            <div className="flex items-center gap-3">
              {activeSocials.map((link) => (
                <SocialIconLink key={link.id} link={link} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.brand.name}. All rights reserved.</p>
          <p className="font-display tracking-[0.16em] uppercase">
            AI Filmmaking · Creative Technology · Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}

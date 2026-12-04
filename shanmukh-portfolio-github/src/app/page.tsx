import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { FeaturedWork } from "@/components/FeaturedWork";
import { WhatIDo } from "@/components/WhatIDo";
import { SelectedProjects } from "@/components/SelectedProjects";
import { ContactSection } from "@/components/ContactSection";
import { SectionSeparator } from "@/components/AnimatedSection";
import { getFeaturedAssets } from "@/lib/assets";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
};

export default function HomePage() {
  const featuredItems = getFeaturedAssets(9);

  return (
    <>
      <Hero />
      <SectionSeparator />
      <FeaturedWork items={featuredItems} />
      <SectionSeparator />
      <WhatIDo />
      <SectionSeparator />
      <SelectedProjects limit={6} showViewAll />
      <SectionSeparator />
      <ContactSection />
    </>
  );
}

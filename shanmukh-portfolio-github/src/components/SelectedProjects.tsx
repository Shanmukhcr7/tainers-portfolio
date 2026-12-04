import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { curatedProjects } from "@/config/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { AnimatedSection } from "@/components/AnimatedSection";

interface SelectedProjectsProps {
  limit?: number;
  showViewAll?: boolean;
}

export function SelectedProjects({
  limit = 6,
  showViewAll = true,
}: SelectedProjectsProps) {
  const list = limit ? curatedProjects.slice(0, limit) : curatedProjects;

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <span className="font-display text-xs tracking-[0.25em] text-[#3B82F6] uppercase">
              Initiatives & Engineering
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Selected Projects
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Real-world automation systems, AI film & education initiatives, and applied software experiments.
            </p>
          </div>

          {showViewAll && (
            <Link
              href="/about#projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#171B3A]/45 px-5 py-2.5 text-xs font-medium tracking-wider text-white/85 uppercase transition-all hover:border-[#8B5CF6]/60 hover:text-white"
            >
              <span>All 8 Projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

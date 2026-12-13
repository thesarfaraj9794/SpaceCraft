"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import TiltCard from "@/components/ui/TiltCard";

/** Portfolio card: opens the project quick-view when activated. */
export default function ProjectCard({ project, onOpen, ratio = "aspect-[4/5]", sizes, preload = false }) {
  return (
    <article className="group">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="block w-full text-left"
        aria-label={`View project: ${project.title}`}
      >
        <TiltCard max={6} data-cursor="View">
        <div className={cn("relative w-full overflow-hidden bg-beige/40", ratio)}>
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            sizes={sizes}
            preload={preload}
            className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/35" />
          <span className="absolute left-5 top-5 bg-ivory/95 px-3 py-1.5 text-[0.6rem] font-medium uppercase tracking-[0.22em] text-charcoal backdrop-blur">
            {project.category}
          </span>
          {/* Hidden when the custom cursor already shows a "View" label */}
          <span className="absolute inset-0 flex items-center justify-center [.has-custom-cursor_&]:hidden">
            <span className="flex h-24 w-24 scale-75 items-center justify-center rounded-full bg-ivory/95 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-charcoal opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100">
              View
            </span>
          </span>
        </div>
        </TiltCard>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl leading-tight text-charcoal transition-colors duration-300 group-hover:text-gold-deep sm:text-[1.75rem]">
              {project.title}
            </h3>
            <p className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-stone">
              {project.location} <span className="mx-2 text-gold">·</span> {project.year}
            </p>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-charcoal">
            <span className="hidden sm:inline">View Project</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
            </span>
          </span>
        </div>
      </button>
    </article>
  );
}

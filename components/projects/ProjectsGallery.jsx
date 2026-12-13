"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { projectCategories } from "@/data/projects";
import { cn, EASE } from "@/lib/utils";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

// Asymmetric two-column rhythm: span, image ratio and vertical offset per position.
const rhythm = [
  { col: "md:col-span-7", ratio: "aspect-[4/5] md:aspect-[6/5]", offset: "" },
  { col: "md:col-span-5", ratio: "aspect-[4/5]", offset: "md:mt-40" },
  { col: "md:col-span-5", ratio: "aspect-[4/5]", offset: "md:-mt-8" },
  { col: "md:col-span-7", ratio: "aspect-[4/5] md:aspect-[6/5]", offset: "md:mt-16" },
];

export default function ProjectsGallery({ projects }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects]
  );

  return (
    <>
      <LayoutGroup>
        <div
          role="group"
          aria-label="Filter projects by category"
          className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {projectCategories.map((cat) => {
            const active = cat === filter;
            const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(cat)}
                className={cn(
                  "relative shrink-0 px-5 py-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300",
                  active ? "text-white" : "text-charcoal/65 hover:text-charcoal"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 bg-ink"
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                )}
                <span className="relative">
                  {cat}
                  <sup className={cn("ml-1 text-[0.55rem]", active ? "text-gold" : "text-stone")}>{count}</sup>
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-12 grid items-start gap-x-6 gap-y-14 md:grid-cols-12 lg:mt-16 lg:gap-x-10 lg:gap-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => {
              const r = rhythm[i % rhythm.length];
              return (
                <motion.div
                  key={project.slug}
                  layout
                  className={cn(r.col, r.offset)}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.8, ease: EASE, delay: (i % 2) * 0.08 }}
                >
                  <ProjectCard
                    project={project}
                    onOpen={setSelected}
                    ratio={r.ratio}
                    sizes="(min-width: 768px) 55vw, 100vw"
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-12 text-center text-stone">New projects in this category are coming soon.</p>
        )}
      </LayoutGroup>

      <AnimatePresence>{selected && <ProjectModal key={selected.slug} project={selected} onClose={close} />}</AnimatePresence>
    </>
  );
}

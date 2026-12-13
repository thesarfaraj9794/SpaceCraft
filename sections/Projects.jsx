import { projects } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/motion";
import ProjectsGallery from "@/components/projects/ProjectsGallery";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-luxe">
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="projects-title"
            eyebrow="Featured Projects"
            title="A Portfolio of Quiet Luxury."
            intro="Residences, villas, workplaces and hospitality venues across Dubai, each one shaped by its owners and resolved down to the smallest detail."
          />
          <Reveal delay={0.2}>
            <Button href="/projects" variant="outlineDark">
              View All Projects
            </Button>
          </Reveal>
        </div>
        <ProjectsGallery projects={projects} />
      </div>
    </section>
  );
}

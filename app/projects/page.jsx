import { projects } from "@/data/projects";
import { images } from "@/data/images";
import PageHero from "@/components/layout/PageHero";
import ProjectsGallery from "@/components/projects/ProjectsGallery";
import Booking from "@/sections/Booking";

export const metadata = {
  title: "Projects – Luxury Interior Design Portfolio",
  description:
    "Explore luxury interior design and fit-out projects in Dubai: penthouses, villas, apartments, offices, restaurants and hospitality spaces.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Spaces Designed to Be Lived In."
        intro="A selection of residential, commercial and hospitality interiors across Dubai and the UAE."
        image={images.dubaiSkyline}
        imageAlt="Dubai skyline at sunset with Burj Khalifa and Downtown towers"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />
      <section aria-label="All projects" className="bg-ivory py-20 sm:py-28">
        <div className="container-luxe">
          <ProjectsGallery projects={projects} />
        </div>
      </section>
      <Booking />
    </>
  );
}

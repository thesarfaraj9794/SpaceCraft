import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import PageHero from "@/components/layout/PageHero";
import Button from "@/components/ui/Button";
import { Reveal, RevealImage } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} – ${project.location}`,
    description: `${project.summary} ${project.type} interior design in ${project.location}, Dubai.`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | ${project.location}, Dubai`,
      description: project.summary,
      images: [{ url: project.cover, alt: project.coverAlt }],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const [, ...rest] = project.gallery;

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.title}
        intro={project.summary}
        image={project.cover}
        imageAlt={project.coverAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section aria-label="Project overview" className="bg-ivory py-20 sm:py-28 lg:py-36">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-charcoal/15 pt-8 lg:grid-cols-1">
              {[
                ["Category", project.category],
                ["Location", `${project.location}, Dubai`],
                ["Property", project.type],
                ["Area", project.area],
                ["Year", project.year],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-stone">{label}</dt>
                  <dd className="mt-2 font-serif text-2xl text-charcoal">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="eyebrow">The Story</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-6 font-serif text-2xl leading-snug text-charcoal sm:text-[1.75rem]">
                <p>{project.description[0]}</p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 space-y-5 text-[0.98rem] leading-relaxed text-stone">
                {project.description.slice(1).map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2} className="mt-12 flex flex-col gap-3 sm:flex-row">
              <Button href={getWhatsAppUrl(whatsappMessages.project(project.title))} variant="gold" size="lg">
                <WhatsAppIcon size={18} /> Discuss a Similar Project
              </Button>
              <Button href="/#booking" variant="outlineDark" size="lg">
                Book a Consultation
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Project gallery" className="bg-ivory pb-24 sm:pb-32">
        <div className="container-luxe grid gap-5 md:grid-cols-12 lg:gap-8">
          {rest.map((img, i) => (
            <RevealImage
              key={img.src}
              src={img.src}
              alt={img.alt}
              className={
                i % 3 === 0
                  ? "aspect-[4/3] md:col-span-12 md:aspect-[21/9]"
                  : i % 3 === 1
                    ? "aspect-[4/5] md:col-span-7"
                    : "aspect-[4/5] md:col-span-5 md:mt-24"
              }
              sizes={i % 3 === 0 ? "100vw" : "(min-width: 768px) 55vw, 100vw"}
              parallax={4}
            />
          ))}
        </div>
      </section>

      <section aria-label="Next project" className="bg-ink text-white">
        <Link href={`/projects/${next.slug}`} className="group relative block overflow-hidden">
          <Image
            src={next.cover}
            alt={next.coverAlt}
            fill
            sizes="100vw"
            className="object-cover opacity-40 transition-all duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:opacity-55"
          />
          <div className="container-luxe relative flex min-h-[46vh] flex-col justify-center py-20">
            <p className="eyebrow">Next Project</p>
            <p className="mt-6 flex items-center gap-6 font-serif text-4xl sm:text-6xl lg:text-7xl">
              {next.title}
              <ArrowRight
                className="h-8 w-8 shrink-0 text-gold transition-transform duration-500 group-hover:translate-x-3 sm:h-12 sm:w-12"
                strokeWidth={1}
              />
            </p>
            <p className="mt-4 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-white/60">
              {next.category} · {next.location}
            </p>
          </div>
        </Link>
      </section>
    </>
  );
}

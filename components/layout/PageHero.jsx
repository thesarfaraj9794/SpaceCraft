import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal, SplitText } from "@/components/ui/motion";

/** Dark image header used by inner pages (projects, services). */
export default function PageHero({ eyebrow, title, intro, image, imageAlt, breadcrumbs = [], children }) {
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-ink text-white">
      <Image src={image} alt={imageAlt} fill preload sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/35" />
      <div className="container-luxe relative pb-16 pt-40 sm:pb-20 lg:pb-24">
        {breadcrumbs.length > 0 && (
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.25em] text-white/55">
                {breadcrumbs.map((crumb, i) => (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {crumb.href ? (
                      <Link href={crumb.href} className="transition-colors hover:text-gold">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-white/85">
                        {crumb.label}
                      </span>
                    )}
                    {i < breadcrumbs.length - 1 && <ChevronRight className="h-3 w-3" strokeWidth={1.25} />}
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        )}
        {eyebrow && (
          <Reveal delay={0.1}>
            <p className="eyebrow mt-8">{eyebrow}</p>
          </Reveal>
        )}
        <SplitText
          as="h1"
          text={title}
          animateOnMount
          delay={0.2}
          className="mt-6 block max-w-5xl font-serif text-[2.8rem] leading-[1] sm:text-6xl lg:text-[5.5rem]"
        />
        {intro && (
          <Reveal delay={0.35}>
            <p className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-white/70">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

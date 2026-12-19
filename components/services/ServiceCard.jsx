import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import TiltCard from "@/components/ui/TiltCard";

/** Image-led service card with a slow zoom, gold rule and reveal-on-hover copy. */
export default function ServiceCard({ service, className, imageClassName, sizes, wide = false }) {
  return (
    <TiltCard max={wide ? 3 : 6} className={className}>
    <Link
      href={`/services/${service.slug}`}
      className="group relative block overflow-hidden bg-ink text-white"
      aria-label={`${service.title}: explore service`}
      data-cursor="Explore"
    >
      <div className={cn("relative w-full overflow-hidden", imageClassName)}>
        <div data-service-image className="absolute inset-0">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/5 transition-opacity duration-700 group-hover:opacity-95" />
      </div>

      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
        <div className="flex items-start justify-between">
          <span className="font-serif text-lg italic text-white/70">{service.number}</span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold">
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
          </span>
        </div>

        <div className={cn(wide && "lg:flex lg:items-end lg:justify-between lg:gap-10")}>
          <div>
            <span className="mb-5 block h-px w-10 bg-gold transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-20" />
            <h3 className="font-serif text-[1.9rem] leading-[1.05] sm:text-4xl">{service.title}</h3>
            <p
              className={cn(
                "mt-3 max-w-sm text-sm leading-relaxed text-white/75 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                "lg:max-h-0 lg:translate-y-3 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:translate-y-0 lg:group-hover:opacity-100",
                wide && "lg:max-h-none lg:translate-y-0 lg:opacity-100"
              )}
            >
              {service.short}
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-gold lg:shrink-0">
            Explore Service
            <span className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-10" />
          </span>
        </div>
      </div>
    </Link>
    </TiltCard>
  );
}

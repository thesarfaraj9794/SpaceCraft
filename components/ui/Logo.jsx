import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Brand logo. Uses `siteConfig.logo.imageSrc` when provided,
 * otherwise renders the typographic monogram + wordmark.
 */
export default function Logo({ tone = "light", className, onClick }) {
  const { logo, name } = siteConfig;
  const isLight = tone === "light";

  return (
    <Link
      href="/#home"
      onClick={onClick}
      aria-label={`${name} – home`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      {logo.imageSrc ? (
        <Image src={logo.imageSrc} alt={name} width={160} height={48} className="h-10 w-auto" preload />
      ) : (
        <>
          <span
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center border font-serif text-[15px] tracking-[0.08em] transition-colors duration-500",
              isLight
                ? "border-white/40 text-white group-hover:border-gold group-hover:text-gold"
                : "border-charcoal/30 text-charcoal group-hover:border-gold group-hover:text-gold"
            )}
          >
            {logo.monogram}
          </span>
          <span className="flex flex-col whitespace-nowrap leading-none">
            <span
              className={cn(
                "font-serif text-[1.35rem] tracking-[0.04em] transition-colors duration-500",
                isLight ? "text-white" : "text-charcoal"
              )}
            >
              {logo.wordmark}
            </span>
            <span
              className={cn(
                "mt-1 text-[0.55rem] font-medium uppercase tracking-[0.32em]",
                isLight ? "text-white/60" : "text-stone"
              )}
            >
              {logo.subline}
            </span>
          </span>
        </>
      )}
    </Link>
  );
}

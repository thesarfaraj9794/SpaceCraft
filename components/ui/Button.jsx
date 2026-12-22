"use client";

import { useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useMagnetic } from "./useMagnetic";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500 ease-out disabled:pointer-events-none disabled:opacity-60";

const sizes = {
  md: "h-12 px-6",
  lg: "h-14 px-9",
  sm: "h-10 px-5 text-[0.66rem]",
};

const variants = {
  gold: "bg-gold text-white hover:text-white",
  dark: "bg-ink text-white hover:text-white",
  outlineLight: "border border-white/40 text-white hover:text-charcoal",
  outlineDark: "border border-charcoal/25 text-charcoal hover:text-white",
};

// Colour of the panel that slides in on hover.
const fills = {
  gold: "bg-gold-deep",
  dark: "bg-gold",
  outlineLight: "bg-white",
  outlineDark: "bg-ink",
};

/**
 * Reusable button. Renders a Next.js Link for internal hrefs, an anchor for
 * external hrefs and a native button otherwise. Magnetic on mouse devices, with
 * a liquid fill that rises from the bottom on hover.
 */
export default function Button({
  href,
  variant = "gold",
  size = "md",
  external = false,
  magnetic = true,
  className,
  children,
  ...props
}) {
  const ref = useRef(null);
  useMagnetic(magnetic ? ref : { current: null }, { strength: 0.25, innerStrength: 0.12 });

  const classes = cn(base, sizes[size], variants[variant], className);
  const content = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute -inset-x-[15%] -bottom-[110%] top-full rounded-[50%] transition-[top,bottom,border-radius] duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-bottom-[10%] group-hover:-top-[10%] group-hover:rounded-[0%]",
          fills[variant]
        )}
      />
      <span data-magnetic-inner className="relative z-10 inline-flex items-center gap-3">
        {children}
      </span>
    </>
  );

  if (href) {
    const isExternal = external || /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a
          ref={ref}
          href={href}
          className={classes}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...props}
        >
          {content}
        </a>
      );
    }
    return (
      <Link ref={ref} href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button ref={ref} className={classes} type={props.type ?? "button"} {...props}>
      {content}
    </button>
  );
}

/** Understated text link with an animated gold underline and arrow slot. */
export function TextLink({ href, children, className, tone = "dark", ...props }) {
  const classes = cn(
    "group inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300",
    tone === "light" ? "text-white hover:text-gold" : "text-charcoal hover:text-gold",
    className
  );
  const inner = (
    <span className="relative inline-flex items-center gap-2 pb-1">
      {children}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-[0.35] bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />
    </span>
  );
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {inner}
    </Link>
  );
}

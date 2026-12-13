import { cn } from "@/lib/utils";
import { Reveal, SplitText } from "./motion";

/** Editorial section heading: gold eyebrow, animated serif title and optional intro. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  as = "h2",
  id,
  className,
  titleClassName,
}) {
  const centered = align === "center";
  return (
    <div className={cn(centered && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && (
        <Reveal>
          <p className={cn("eyebrow", centered && "justify-center")}>{eyebrow}</p>
        </Reveal>
      )}
      <SplitText
        as={as}
        id={id}
        text={title}
        className={cn(
          "mt-6 block font-serif text-[2.4rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem]",
          tone === "light" ? "text-white" : "text-charcoal",
          titleClassName
        )}
      />
      {intro && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              "mt-6 max-w-xl text-[0.98rem] leading-relaxed",
              centered && "mx-auto",
              tone === "light" ? "text-white/65" : "text-stone"
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { cn, EASE } from "@/lib/utils";

/**
 * Fades, un-blurs and lifts its children into view once, when scrolled into the viewport.
 * `tilt` adds a 3D swing-up (degrees of rotateX) for cards.
 */
export function Reveal({ children, delay = 0, y = 28, tilt = 0, className, as = "div", amount = 0.25 }) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      className={className}
      style={tilt ? { transformPerspective: 1200, transformOrigin: "50% 100%" } : undefined}
      initial={{ opacity: 0, y, rotateX: tilt, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}

const staggerParent = {
  hidden: {},
  show: (stagger = 0.1) => ({ transition: { staggerChildren: stagger } }),
};

const staggerChild = {
  hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE },
    transitionEnd: { filter: "none" },
  },
};

/** Parent that staggers the entrance of its <StaggerItem> children. */
export function Stagger({ children, className, stagger = 0.1, as = "div", amount = 0.2 }) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      className={className}
      variants={staggerParent}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className, as = "div" }) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component className={className} variants={staggerChild}>
      {children}
    </Component>
  );
}

/**
 * Splits text into words that rise from behind a mask, one after another.
 * Renders the full string for screen readers.
 */
export function SplitText({ text, as = "span", className, delay = 0, stagger = 0.06, animateOnMount = false, id }) {
  const Component = motion[as] ?? motion.span;
  const words = text.split(" ");
  const trigger = animateOnMount
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, amount: 0.5 } };

  return (
    <Component
      id={id}
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
          style={{ perspective: 600 }}
        >
          <motion.span
            className="inline-block origin-bottom"
            variants={{
              hidden: { y: "110%", rotateX: -70, opacity: 0 },
              show: { y: "0%", rotateX: 0, opacity: 1, transition: { duration: 1.2, ease: EASE } },
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}

/**
 * Image that is revealed with a sliding mask, plus optional scroll parallax.
 * The wrapper must define the size (e.g. aspect ratio or height).
 */
export function RevealImage({
  src,
  alt,
  className,
  imageClassName,
  sizes = "100vw",
  preload = false,
  parallax = 0,
  direction = "up",
  delay = 0,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : [`-${parallax}%`, `${parallax}%`]);

  const clipFrom = {
    up: "inset(100% 0% 0% 0%)",
    left: "inset(0% 100% 0% 0%)",
    right: "inset(0% 0% 0% 100%)",
  }[direction];

  // The in-view trigger sits on an unclipped wrapper: Chromium reports an element
  // hidden by its own clip-path as not intersecting, so whileInView would never fire.
  return (
    <motion.div
      ref={ref}
      className={cn("relative", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden"
        variants={{
          hidden: { clipPath: clipFrom },
          show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.4, ease: EASE, delay } },
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={parallax ? { y, scale: 1 + (parallax * 2.2) / 100 } : undefined}
        >
          <motion.div
            className="absolute inset-0"
            variants={{
              hidden: { scale: 1.18 },
              show: { scale: 1, transition: { duration: 1.8, ease: EASE, delay } },
            }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              preload={preload}
              className={cn("object-cover", imageClassName)}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Wraps children in a vertical scroll parallax layer. */
export function Parallax({ children, offset = 60, className }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [offset, -offset]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Counts up to `value` when scrolled into view. */
export function AnimatedCounter({ value, suffix = "", duration = 2.2, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;
    if (reduce) {
      node.textContent = `${value}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: EASE,
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, duration, reduce]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}

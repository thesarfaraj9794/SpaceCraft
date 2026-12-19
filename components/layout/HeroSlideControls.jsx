"use client";

import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/** Caption, slide selectors with a running progress bar, and a pause button. */
export default function HeroSlideControls({ slides, index, playing, running, duration, onSelect, onToggle, onEnd }) {
  const slide = slides[index];
  const caption = (
    <>
      <span className="block font-serif text-lg leading-tight text-white">{slide.title}</span>
      <span className="mt-0.5 block text-[0.58rem] font-medium uppercase tracking-[0.24em] text-beige/80">{slide.place}</span>
    </>
  );

  return (
    <div className="flex items-center gap-6 sm:mr-20">
      <div key={index} className="hidden animate-[hero-caption_0.8s_ease-out] text-right xl:block">
        {slide.href ? (
          <Link href={slide.href} className="block transition-opacity hover:opacity-75">
            {caption}
          </Link>
        ) : (
          caption
        )}
      </div>
      <div className="flex items-center">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Show slide ${i + 1}: ${s.title}`}
            aria-current={i === index ? "true" : undefined}
            className="px-1 py-4"
          >
            <span
              className={cn(
                "relative block h-0.5 overflow-hidden bg-white/30 transition-[width] duration-700",
                i === index ? "w-12" : "w-5"
              )}
            >
              {i === index && (
                <span
                  className="absolute inset-0 origin-left bg-gold"
                  onAnimationEnd={onEnd}
                  style={
                    playing
                      ? { animation: `hero-progress ${duration}ms linear both`, animationPlayState: running ? "running" : "paused" }
                      : undefined
                  }
                />
              )}
            </span>
          </button>
        ))}
        <button
          type="button"
          onClick={onToggle}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          className="ml-2 p-2 text-white/70 transition-colors hover:text-gold"
        >
          {playing ? <Pause className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Play className="h-3.5 w-3.5" strokeWidth={1.5} />}
        </button>
      </div>
    </div>
  );
}

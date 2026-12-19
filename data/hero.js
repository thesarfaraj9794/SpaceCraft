import { images } from "./images";
import { projects } from "./projects";

// Projects shown in the home page hero, by slug. Reorder or swap them here.
const featured = ["luxury-dubai-penthouse", "modern-arabian-villa", "luxury-bedroom-design"];

export const heroSlides = [
  { image: images.hero, title: "Timber & Light", place: "Signature Living" },
  ...featured
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean)
    .map((p) => ({ image: p.cover, title: p.title, place: p.location, href: `/projects/${p.slug}` })),
];

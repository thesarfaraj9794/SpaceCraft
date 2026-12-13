/**
 * Central image library. Every photograph on the site is referenced from here,
 * so replacing an image with your own project photography is a one-line change.
 * Values can be remote URLs (allowed in next.config.mjs) or paths in /public.
 */
const unsplash = (id, width = 2000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const images = {
  hero: unsplash("1600607687939-ce8a6c25118c", 2400),
  about: unsplash("1600210491892-03d54c0aaf87"),
  aboutDetail: unsplash("1618219944342-824e40a13285", 1200),
  dubaiSkyline: unsplash("1512453979798-5ea266f8880c", 2400),

  services: {
    residential: unsplash("1600210492486-724fe5c67fb0"),
    villa: unsplash("1613490493576-7fde63acd811"),
    commercial: unsplash("1497366811353-6870744d04b2"),
    hospitality: unsplash("1590490360182-c33d57733427"),
    fitOut: unsplash("1600607687920-4e2a09cf159d"),
    planning: unsplash("1503387762-592deb58ef4e"),
  },

  why: unsplash("1600566753086-00f18fb6b3ea"),

  process: {
    consultation: unsplash("1581858726788-75bc0f6a952d"),
    concept: unsplash("1615529182904-14819c35db37"),
    planning: unsplash("1616047006789-b7af5afb8c20"),
    execution: unsplash("1600566752355-35792bedcfea"),
    handover: unsplash("1600585154526-990dced4db0d"),
  },

  visualization: {
    main: unsplash("1615873968403-89e068629265"),
    secondary: unsplash("1617806118233-18e1de247200", 1400),
    tertiary: unsplash("1618219908412-a29a1bb7b86e", 1000),
  },

  testimonials: unsplash("1618221195710-dd6b41faaea6"),
  booking: unsplash("1616486338812-3dadae4b4ace"),
};

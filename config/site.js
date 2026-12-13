/**
 * Central business configuration.
 * Every piece of company information used across the website lives here.
 * Update these values once and they propagate to the navbar, footer, contact
 * section, booking flow, WhatsApp links, SEO metadata and structured data.
 */
export const siteConfig = {
  name: "Maison Sable",
  legalName: "Maison Sable Interior Design & Fit-Out",
  tagline: "Interior Design & Fit-Out Studio",
  description:
    "Maison Sable is a luxury interior design and fit-out studio in Dubai creating bespoke residential, villa, commercial and hospitality interiors across the UAE.",

  // Public URL of the deployed website (used for canonical URLs, sitemap and Open Graph).
  url: "https://www.maisonsable.ae",

  // Logo: leave `imageSrc` empty to use the typographic wordmark,
  // or set it to a file in /public, e.g. "/logo.svg".
  logo: {
    wordmark: "Maison Sable",
    monogram: "MS",
    subline: "Interiors · Dubai",
    imageSrc: "",
  },

  // WhatsApp business number in international format: digits only, no "+" or spaces.
  whatsappNumber: "971500000000",

  // Phone number as dialled (used for tel: links) and as displayed.
  phone: "+971500000000",
  phoneDisplay: "+971 50 000 0000",

  email: "hello@maisonsable.ae",

  address: {
    line1: "Office 000, Business Bay",
    city: "Dubai",
    country: "United Arab Emirates",
    countryCode: "AE",
    short: "Dubai, UAE",
  },

  // Approximate coordinates for local SEO structured data (Business Bay, Dubai).
  geo: { latitude: 25.1857, longitude: 55.2721 },

  workingHours: [
    { days: "Monday – Friday", hours: "9:00 AM – 7:00 PM" },
    { days: "Saturday", hours: "10:00 AM – 5:00 PM" },
    { days: "Sunday", hours: "By appointment" },
  ],

  // Google Maps embed URL. Replace with the "Embed a map" URL of your office.
  mapEmbedUrl: "https://www.google.com/maps?q=Business+Bay,+Dubai&output=embed",
  mapLink: "https://maps.google.com/?q=Business+Bay,+Dubai",

  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
  },

  // Date the content was last updated (used by the sitemap).
  lastUpdated: "2026-12-05",
};

export const navLinks = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About Us", href: "/#about", id: "about" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Our Process", href: "/#process", id: "process" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

/**
 * Studio statistics shown in the About section.
 * PLACEHOLDER VALUES: replace with the company's verified figures before launch.
 */
export const stats = [
  { value: 12, suffix: "+", label: "Years of Experience" },
  { value: 250, suffix: "+", label: "Projects Completed" },
  { value: 180, suffix: "+", label: "Happy Clients" },
  { value: 100, suffix: "%", label: "Design Excellence" },
];

/**
 * Set to false once the sample testimonials in data/testimonials.js have been
 * replaced with real, approved client feedback.
 */
export const showTestimonialPlaceholderNotice = true;

# Maison Sable – Luxury Interior Design Website (Dubai)

A premium, fully responsive website for a luxury interior design and fit-out studio, built with
**Next.js (App Router) in JavaScript**, Tailwind CSS v4, Framer Motion and Lucide icons.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

## Where to change things

| What | File |
| --- | --- |
| Company name, logo, **WhatsApp number**, phone, email, address, hours, map, social links | `config/site.js` |
| About-section statistics (placeholder values) | `config/site.js` → `stats` |
| All photography (one place to swap images) | `data/images.js` |
| Services (title, copy, image, inclusions) | `data/services.js` |
| Portfolio projects (title, category, location, year, gallery) | `data/projects.js` |
| Why-choose-us items, process steps, 3D features, testimonials | `data/content.js` |
| Booking form options (country codes, budgets, time slots) | `data/booking.js` |
| Brand colours and fonts | `app/globals.css` (`@theme`) and `app/layout.jsx` |

### WhatsApp
Set `whatsappNumber` in `config/site.js` in international format, **digits only**
(e.g. `971501234567`). Every WhatsApp link on the site (navbar, hero, services, project
pages, booking form, contact form, footer and the floating button) is built from this value
by `lib/whatsapp.js`.

The booking form validates all required fields, builds a formatted message and opens
`https://wa.me/<number>?text=…`. The visitor then sees a confirmation explaining that they
must press **Send** in WhatsApp to complete the request.

### Logo
Leave `logo.imageSrc` empty to use the typographic monogram, or add a file to `/public`
(e.g. `/public/logo.svg`) and set `imageSrc: "/logo.svg"`.

### Images
Images are served from Unsplash (allowed in `next.config.mjs`). To use your own photos,
place them in `/public/images/...` and reference them as `"/images/your-photo.jpg"` in the
data files, or add your CDN host to `images.remotePatterns`.

## Replace before launch
- `config/site.js`: real WhatsApp number, phone, email, address, social URLs, domain (`url`), map embed.
- `config/site.js` → `stats`: placeholder figures; replace with verified numbers.
- `data/content.js` → `testimonials`: sample text; replace with approved client feedback, then
  set `showTestimonialPlaceholderNotice` to `false`.
- `data/projects.js`: sample projects shown with stock photography; replace with real work.

## Project structure

```
app/            Routes: home, /projects, /projects/[slug], /services/[slug], 404, sitemap, robots
sections/       Home page sections (Hero, About, Services, Projects, WhyChooseUs, Process,
                Visualization, Testimonials, Booking, Contact)
components/
  layout/       Navbar, Footer, FloatingWhatsApp, PageHero, MotionProvider
  ui/           Button, Logo, SectionHeading, brand icons, animation primitives (motion.jsx)
  projects/     ProjectCard, ProjectModal, ProjectsGallery (filters + quick view)
  services/     ServiceCard
  forms/        BookingForm, ContactForm, Field
config/         Central business configuration
data/           Content, images, services, projects, booking options
lib/            WhatsApp helpers, validation, utilities
```

## Notes
- Animations respect `prefers-reduced-motion` (Framer Motion `MotionConfig reducedMotion="user"`
  plus CSS fallbacks).
- SEO: per-page metadata, Open Graph/Twitter cards, canonical URLs, LocalBusiness JSON-LD with
  Dubai geo data, `sitemap.xml` and `robots.txt`.
- The project uses Next.js 16 with Cache Components enabled; the footer year is computed in a
  cached server function so pages stay fully prerendered.

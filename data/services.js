import { images } from "./images";

export const services = [
  {
    slug: "residential-interior-design",
    number: "01",
    title: "Residential Interior Design",
    short: "Luxury apartments, penthouses, and private residences.",
    image: images.services.residential,
    imageAlt: "Sunlit contemporary living room with leather sofa and curated artwork",
    intro:
      "Homes composed around the way you live. We shape apartments, penthouses and private residences into calm, layered spaces where every material, proportion and light source is considered.",
    includes: [
      "Full-home interior concepts and styling",
      "Bespoke joinery, wardrobes and kitchens",
      "Lighting design and smart-home integration",
      "Furniture, art and accessory curation",
    ],
  },
  {
    slug: "villa-interior-design",
    number: "02",
    title: "Villa Interior Design",
    short: "Bespoke luxury villa interiors with sophisticated details.",
    image: images.services.villa,
    imageAlt: "Modern white villa with a private infinity pool at dusk",
    intro:
      "Villas demand a narrative that flows from the arrival hall to the garden terrace. We design generous, cohesive interiors that balance grand entertaining spaces with intimate family retreats.",
    includes: [
      "Architectural interior planning across all floors",
      "Majlis, formal dining and entertainment suites",
      "Master suites, dressing rooms and spa bathrooms",
      "Indoor–outdoor living and landscape coordination",
    ],
  },
  {
    slug: "commercial-interior-design",
    number: "03",
    title: "Commercial Interior Design",
    short: "Offices, corporate spaces, and professional environments.",
    image: images.services.commercial,
    imageAlt: "Open-plan office with floor-to-ceiling glazing and polished concrete",
    intro:
      "Workplaces that express your brand and support how your teams actually work. We combine space efficiency, acoustics and refined finishes into environments that impress clients and retain talent.",
    includes: [
      "Workplace strategy and space programming",
      "Executive suites, boardrooms and receptions",
      "Brand-led material and graphics integration",
      "Compliance with Dubai authority requirements",
    ],
  },
  {
    slug: "hospitality-interior-design",
    number: "04",
    title: "Hospitality Interior Design",
    short: "Hotels, restaurants, cafes, and hospitality spaces.",
    image: images.services.hospitality,
    imageAlt: "Elegant hotel suite with tufted bed, warm lamps and heavy drapery",
    intro:
      "Memorable guest experiences begin with atmosphere. From boutique hotels to signature restaurants, we craft immersive interiors that are durable, operationally intelligent and unmistakably yours.",
    includes: [
      "Hotel lobbies, suites and amenity spaces",
      "Restaurant, café and lounge concepts",
      "Back-of-house and service flow planning",
      "FF&E specification and procurement",
    ],
  },
  {
    slug: "interior-fit-out",
    number: "05",
    title: "Interior Fit-Out",
    short: "Complete interior execution, finishing, and installation.",
    image: images.services.fitOut,
    imageAlt: "Minimal interior with concrete staircase, timber accents and dining table",
    intro:
      "Design is only as good as its execution. Our fit-out teams deliver turnkey construction, finishing and installation with meticulous site management and a single point of accountability.",
    includes: [
      "Turnkey fit-out and project management",
      "Authority approvals and MEP coordination",
      "Custom joinery, stone and metal works",
      "Snagging, quality control and handover",
    ],
  },
  {
    slug: "space-planning-consultation",
    number: "06",
    title: "Space Planning & Consultation",
    short: "Smart layouts and personalized design consultation.",
    image: images.services.planning,
    imageAlt: "Designer sketching an architectural floor plan by hand",
    intro:
      "Clarity before commitment. Our consultations and space-planning studies help you unlock a property's potential, refine layouts and make confident decisions before any construction begins.",
    includes: [
      "On-site or virtual design consultations",
      "Layout optimisation and zoning studies",
      "Furniture planning and circulation analysis",
      "Budget guidance and phasing advice",
    ],
  },
];

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);

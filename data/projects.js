/**
 * Portfolio data. The entries below are sample projects illustrated with
 * licensed stock photography. Replace titles, years, descriptions and images
 * with the studio's own completed work.
 */
const unsplash = (id, width = 2000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const projectCategories = ["All", "Residential", "Commercial", "Hospitality", "Villas"];

export const projects = [
  {
    slug: "luxury-dubai-penthouse",
    title: "Luxury Dubai Penthouse",
    category: "Residential",
    type: "Penthouse",
    location: "Downtown Dubai",
    year: "2025",
    area: "6,200 sq ft",
    cover: unsplash("1564078516393-cf04bd966897"),
    coverAlt: "Double-height penthouse living room glowing at dusk with skyline views",
    summary:
      "A double-height sky residence layered in warm stone, bronze and soft textiles, framed by sweeping city views.",
    description: [
      "Conceived as a private retreat above the city, this penthouse balances dramatic volume with a sense of intimacy. A restrained palette of travertine, smoked oak and brushed bronze lets the panoramic glazing take centre stage.",
      "Bespoke joinery conceals storage and technology, while a layered lighting scheme transforms the residence from bright daytime living to an atmospheric evening setting for entertaining.",
    ],
    gallery: [
      { src: unsplash("1564078516393-cf04bd966897"), alt: "Penthouse lounge with sectional sofa and double-height windows" },
      { src: unsplash("1600210492486-724fe5c67fb0"), alt: "Sunlit living area with leather sofa and gallery wall" },
      { src: unsplash("1604014237800-1c9102c219da"), alt: "Open living and dining space with timber feature wall" },
      { src: unsplash("1503174971373-b1f69850bded"), alt: "Lounge with black accent chairs and terrace views" },
    ],
  },
  {
    slug: "modern-arabian-villa",
    title: "Modern Arabian Villa",
    category: "Villas",
    type: "Private Villa",
    location: "Emirates Hills",
    year: "2025",
    area: "14,500 sq ft",
    cover: unsplash("1613977257363-707ba9348227"),
    coverAlt: "Contemporary white villa with landscaped garden and swimming pool",
    summary:
      "A contemporary family villa where Arabian hospitality meets clean modern architecture and resort-style living.",
    description: [
      "The brief called for a home that could host large gatherings while remaining serene for everyday family life. We organised the villa around a light-filled central hall, with a formal majlis and dining suite on one side and relaxed family spaces opening to the pool on the other.",
      "Arched openings, hand-finished plaster and carved timber screens reference regional craft, reinterpreted through a calm, contemporary lens.",
    ],
    gallery: [
      { src: unsplash("1613977257363-707ba9348227"), alt: "Villa exterior with pool and lounge terrace" },
      { src: unsplash("1600210491892-03d54c0aaf87"), alt: "Formal living room with arched windows and timber beams" },
      { src: unsplash("1600596542815-ffad4c1539a9"), alt: "Modern villa facade beside a turquoise pool" },
      { src: unsplash("1600566753086-00f18fb6b3ea"), alt: "Bright family lounge with floating staircase" },
    ],
  },
  {
    slug: "contemporary-apartment",
    title: "Contemporary Apartment",
    category: "Residential",
    type: "Apartment",
    location: "Dubai Marina",
    year: "2024",
    area: "2,400 sq ft",
    cover: unsplash("1600210491369-e753d80a41f3"),
    coverAlt: "Minimal contemporary apartment living room with curated art",
    summary:
      "A calm, gallery-like apartment with tailored storage, soft monochrome tones and sculptural furniture.",
    description: [
      "Designed for a young professional couple, this marina apartment was reworked to feel larger, brighter and more personal. Walls were simplified, storage was built into every alcove and the kitchen was opened to the living space.",
      "A monochrome base with warm timber and brass accents allows the owners' art collection to become the focal point.",
    ],
    gallery: [
      { src: unsplash("1600210491369-e753d80a41f3"), alt: "Living room with white sofa and framed artwork" },
      { src: unsplash("1600489000022-c2086d79f9d4"), alt: "Kitchen with charcoal cabinetry and open shelving" },
      { src: unsplash("1600121848594-d8644e57abab"), alt: "Grey living room with pendant lighting" },
      { src: unsplash("1586023492125-27b2c045efd7"), alt: "Reading corner with yellow armchair and floor lamp" },
    ],
  },
  {
    slug: "luxury-bedroom-design",
    title: "Luxury Bedroom Design",
    category: "Residential",
    type: "Master Suite",
    location: "Palm Jumeirah",
    year: "2024",
    area: "1,100 sq ft",
    cover: unsplash("1616594039964-ae9021a400a0"),
    coverAlt: "Luxury master bedroom with channel-tufted headboard and soft textiles",
    summary:
      "A hotel-inspired master suite with a sculpted upholstered bed, layered textures and hidden dressing storage.",
    description: [
      "This master suite was conceived as a private sanctuary. A channel-tufted headboard, deep-pile rugs and blackout drapery create a cocooning atmosphere, while integrated lighting offers scenes for reading, relaxing and sleeping.",
      "A walk-through dressing room with backlit wardrobes connects the bedroom to a spa-like bathroom.",
    ],
    gallery: [
      { src: unsplash("1616594039964-ae9021a400a0"), alt: "Bedroom with tufted bed and dark feature wall" },
      { src: unsplash("1617104678098-de229db51175"), alt: "Moody bedroom with black textured wall and garden view" },
      { src: unsplash("1600607687644-c7171b42498f"), alt: "Minimal white bedroom with linen bedding" },
      { src: unsplash("1631049307264-da0ec9d70304"), alt: "Hotel-style bedroom with upholstered headboard" },
    ],
  },
  {
    slug: "modern-office-interior",
    title: "Modern Office Interior",
    category: "Commercial",
    type: "Corporate Office",
    location: "DIFC",
    year: "2024",
    area: "9,800 sq ft",
    cover: unsplash("1497366216548-37526070297c"),
    coverAlt: "Modern office corridor with glass partitions and integrated storage",
    summary:
      "A refined headquarters for a financial firm, combining quiet focus areas with collaborative client-facing spaces.",
    description: [
      "The workplace was planned around a welcoming reception and client lounge, flowing into flexible workspaces, private offices and acoustically treated meeting rooms.",
      "Glass partitions maximise daylight while timber, felt and stone soften the corporate aesthetic and reflect the firm's understated identity.",
    ],
    gallery: [
      { src: unsplash("1497366216548-37526070297c"), alt: "Office corridor with glass meeting rooms" },
      { src: unsplash("1524758631624-e2822e304c36"), alt: "Collaborative lounge with designer chairs" },
      { src: unsplash("1600494603989-9650cf6ddd3d"), alt: "Private office with green feature wall" },
      { src: unsplash("1497366811353-6870744d04b2"), alt: "Open-plan workspace with city views" },
    ],
  },
  {
    slug: "premium-restaurant-interior",
    title: "Premium Restaurant Interior",
    category: "Hospitality",
    type: "Fine Dining Restaurant",
    location: "Jumeirah",
    year: "2023",
    area: "4,300 sq ft",
    cover: unsplash("1517248135467-4c7edcad34c4"),
    coverAlt: "Atmospheric restaurant interior with dark timber and warm lighting",
    summary:
      "An intimate fine-dining destination with dark timber, brass detailing and theatrical, warm lighting.",
    description: [
      "Inspired by the ritual of shared dining, the restaurant is arranged as a sequence of distinct moments: an arrival bar, a lively main dining room and secluded booths for private gatherings.",
      "Dark-stained timber, aged brass and textured upholstery are lit by layered, low-glare fixtures that make every table feel like the best seat in the house.",
    ],
    gallery: [
      { src: unsplash("1517248135467-4c7edcad34c4"), alt: "Restaurant dining room with timber and black chairs" },
      { src: unsplash("1552566626-52f8b828add9"), alt: "Lively dining hall with warm pendant lighting" },
      { src: unsplash("1414235077428-338989a2e8c0"), alt: "Plated fine-dining dish on a set table" },
      { src: unsplash("1559339352-11d035aa65de"), alt: "Restaurant terrace with sea views" },
    ],
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);

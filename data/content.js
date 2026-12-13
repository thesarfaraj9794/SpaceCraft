import { images } from "./images";

export const aboutHighlights = [
  { title: "Creative Vision", text: "Original concepts shaped around your story, never a template." },
  { title: "Attention to Detail", text: "Every junction, reveal and finish drawn and checked." },
  { title: "Premium Materials", text: "Natural stone, fine timbers and artisan finishes sourced globally." },
  { title: "Functional Layouts", text: "Beauty grounded in how each space is truly used." },
  { title: "Personalized Solutions", text: "Bespoke furniture, joinery and art curated for you." },
  { title: "Quality Execution", text: "In-house fit-out teams delivering to exacting standards." },
];

// `icon` is a key resolved to a Lucide icon inside the WhyChooseUs section.
export const whyChooseUs = [
  {
    icon: "pen",
    title: "Bespoke Design Solutions",
    text: "No two clients live alike. Every concept, layout and piece of joinery is designed specifically for you and your space.",
  },
  {
    icon: "gem",
    title: "Premium Material Selection",
    text: "We source natural stone, rare veneers, fine fabrics and artisan finishes from trusted suppliers in the region and abroad.",
  },
  {
    icon: "compass",
    title: "Experienced Design Approach",
    text: "A multidisciplinary team of designers, architects and site managers who understand Dubai's properties and regulations.",
  },
  {
    icon: "eye",
    title: "Attention to Every Detail",
    text: "From shadow gaps to door handles, we resolve the small details that make a space feel truly exceptional.",
  },
  {
    icon: "messages",
    title: "Transparent Communication",
    text: "Clear proposals, defined milestones and regular updates, so you always know where your project stands.",
  },
  {
    icon: "handshake",
    title: "End-to-End Project Support",
    text: "One accountable partner from the first sketch through approvals, fit-out, styling and final handover.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Initial Consultation",
    text: "Understand the client's requirements, lifestyle, and budget.",
    detail:
      "We meet at your property or our studio to listen. We discuss how you live and work, your aspirations, timelines and investment range, and we assess the site to define a clear project brief.",
    image: images.process.consultation,
    imageAlt: "Calm minimal hallway with timber console and round mirror",
  },
  {
    number: "02",
    title: "Concept Development",
    text: "Develop creative concepts and mood boards.",
    detail:
      "Our designers translate the brief into a design narrative: mood boards, material palettes, reference imagery and initial spatial ideas that set the tone for the entire project.",
    image: images.process.concept,
    imageAlt: "Layered living room with rattan pendants and natural textures",
  },
  {
    number: "03",
    title: "Design & Planning",
    text: "Prepare layouts, 3D visualizations, and material selections.",
    detail:
      "Detailed layouts, photorealistic 3D visualisations, lighting plans, joinery drawings and finalised material selections are prepared, refined with you and costed before any work begins.",
    image: images.process.planning,
    imageAlt: "Living room render with orange sofa and arched mirror",
  },
  {
    number: "04",
    title: "Execution & Fit-Out",
    text: "Transform approved designs into reality.",
    detail:
      "Our fit-out team manages approvals, procurement and construction on site, coordinating every trade and controlling quality, schedule and budget with regular progress reports.",
    image: images.process.execution,
    imageAlt: "Completed bathroom with freestanding tub and dark stone finishes",
  },
  {
    number: "05",
    title: "Final Handover",
    text: "Deliver the completed space with attention to detail.",
    detail:
      "After meticulous snagging and styling, we hand over a finished, move-in-ready space, complete with documentation, warranties and continued after-care support.",
    image: images.process.handover,
    imageAlt: "Finished contemporary residence with timber screen facade",
  },
];

export const visualizationFeatures = [
  { title: "Photorealistic Renders", text: "Lifelike imagery of every room, finish and lighting mood." },
  { title: "Immersive Walkthroughs", text: "Experience the flow of your home before construction starts." },
  { title: "Material & Lighting Studies", text: "Compare palettes and lighting scenes side by side." },
];

/**
 * SAMPLE TESTIMONIALS: placeholder content for layout purposes only.
 * Replace with genuine, approved client feedback before launch.
 */
export const testimonials = [
  {
    quote:
      "From the first consultation to the final handover, the team listened carefully and translated our ideas into a home that feels both elegant and deeply personal.",
    author: "Client Name",
    role: "Villa Owner · Sample Testimonial",
  },
  {
    quote:
      "The attention to detail was remarkable. Every material, every joint and every light was considered, and the project was delivered with complete transparency.",
    author: "Client Name",
    role: "Penthouse Owner · Sample Testimonial",
  },
  {
    quote:
      "Our new office reflects our brand perfectly. Clients notice the difference the moment they walk in, and our team loves working in the space.",
    author: "Client Name",
    role: "Commercial Client · Sample Testimonial",
  },
];

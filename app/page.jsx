import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Services from "@/sections/Services";
import Projects from "@/sections/Projects";
import WhyChooseUs from "@/sections/WhyChooseUs";
import Process from "@/sections/Process";
import Visualization from "@/sections/Visualization";
import Testimonials from "@/sections/Testimonials";
import Booking from "@/sections/Booking";
import Contact from "@/sections/Contact";
import Marquee from "@/components/ui/Marquee";

const disciplines = ["Residential", "Villas", "Penthouses", "Commercial", "Hospitality", "Turnkey Fit-Out"];
const materials = ["Natural Stone", "Bespoke Joinery", "Artisan Finishes", "Lighting Design", "Curated Art"];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={disciplines} tone="dark" />
      <About />
      <Services />
      <Projects />
      <Marquee items={materials} tone="light" reverse speed={48} className="border-t border-charcoal/10" />
      <WhyChooseUs />
      <Process />
      <Visualization />
      <Testimonials />
      <Booking />
      <Contact />
    </>
  );
}

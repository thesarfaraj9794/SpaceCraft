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

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <WhyChooseUs />
      <Process />
      <Visualization />
      <Testimonials />
      <Booking />
      <Contact />
    </>
  );
}

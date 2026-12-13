import { Compass, Eye, Gem, Handshake, MessagesSquare, PenTool } from "lucide-react";
import { whyChooseUs } from "@/data/content";
import { images } from "@/data/images";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, RevealImage, Stagger, StaggerItem } from "@/components/ui/motion";
import TiltCard from "@/components/ui/TiltCard";

const icons = {
  pen: PenTool,
  gem: Gem,
  compass: Compass,
  eye: Eye,
  messages: MessagesSquare,
  handshake: Handshake,
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-title"
      className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-32 lg:py-40"
    >
      <div className="container-luxe relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="why-title"
              tone="light"
              eyebrow="Why Choose Us"
              title="Where Vision Meets Exceptional Craftsmanship."
              titleClassName="lg:text-[3.3rem]"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-white/60">
                Clients trust us with their most personal spaces because we combine a distinctive design voice
                with the discipline to deliver it flawlessly.
              </p>
            </Reveal>
            <RevealImage
              src={images.why}
              alt="Bright double-height family lounge with a floating timber staircase"
              className="mt-12 hidden aspect-[4/3] w-full lg:block"
              sizes="(min-width: 1024px) 38vw, 0px"
              parallax={5}
              direction="left"
            />
          </div>
        </div>

        <Stagger className="grid gap-px self-start bg-white/10 sm:grid-cols-2 lg:col-span-7" stagger={0.09}>
          {whyChooseUs.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <StaggerItem key={item.title} className="relative bg-ink hover:z-10">
                <TiltCard
                  max={7}
                  glare={false}
                  spotlight
                  scale={1.03}
                  className="h-full"
                  innerClassName="group bg-ink p-8 transition-colors duration-700 hover:bg-[#262724] hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:p-10 lg:min-h-[300px]"
                >
                <span className="absolute left-0 top-0 h-px w-0 bg-gold transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
                <div data-depth="40" className="relative flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/35 text-gold transition-all duration-700 group-hover:rotate-[360deg] group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                    <Icon className="h-5 w-5" strokeWidth={1.1} />
                  </span>
                  <span className="font-serif text-lg italic text-white/25 transition-colors duration-500 group-hover:text-gold">0{i + 1}</span>
                </div>
                <h3 data-depth="28" className="relative mt-10 font-serif text-[1.65rem] leading-tight">{item.title}</h3>
                <p data-depth="16" className="relative mt-4 text-sm leading-relaxed text-white/55">{item.text}</p>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

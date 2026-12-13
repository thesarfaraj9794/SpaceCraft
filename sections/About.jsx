import { images } from "@/data/images";
import { aboutHighlights } from "@/data/content";
import { stats } from "@/config/site";
import SectionHeading from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import { AnimatedCounter, Parallax, Reveal, RevealImage, Stagger, StaggerItem } from "@/components/ui/motion";
import ScrubText from "@/components/ui/ScrubText";
import TiltCard from "@/components/ui/TiltCard";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-luxe grid items-start gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Imagery */}
        <div className="relative lg:col-span-6">
          <TiltCard max={5} className="w-full lg:w-[88%]">
            <RevealImage
              src={images.about}
              alt="Elegant living room with arched black-framed windows, timber ceiling beams and fireplace"
              className="aspect-[4/5] w-full sm:aspect-[5/6]"
              sizes="(min-width: 1024px) 45vw, 100vw"
              parallax={6}
            />
          </TiltCard>
          <Parallax
            offset={50}
            className="absolute -bottom-12 right-0 hidden w-[42%] border-[10px] border-ivory sm:block lg:-bottom-16"
          >
            <RevealImage
              src={images.aboutDetail}
              alt="Detail of a curved velvet armchair beside a brass floor lamp"
              className="aspect-[3/4] w-full"
              sizes="(min-width: 1024px) 20vw, 40vw"
              delay={0.3}
            />
          </Parallax>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 lg:pl-8 lg:pt-10">
          <SectionHeading
            id="about-title"
            eyebrow="About the Studio"
            title="Designing Spaces. Defining Experiences."
            titleClassName="lg:text-[3.4rem]"
          />
          <ScrubText
            className="mt-8 font-serif text-2xl leading-snug text-charcoal sm:text-[1.7rem]"
            text="We believe a truly luxurious interior is felt before it is seen: in the quality of light, the weight of a door, the texture beneath your hand."
          />
          <Reveal delay={0.2}>
            <div className="mt-6 space-y-5 text-[0.98rem] leading-relaxed text-stone">
              <p>
                Our Dubai studio brings together interior designers, architects and craftspeople to create
                residences, villas and commercial spaces of quiet distinction. Each project begins with listening,
                understanding how you live, work and entertain, before a single line is drawn.
              </p>
              <p>
                From the first concept to the final styled handover, we manage every detail in-house, pairing a
                refined design language with rigorous execution so that the finished space is as exceptional as
                the vision behind it.
              </p>
            </div>
          </Reveal>

          <Stagger className="mt-12 grid gap-x-8 gap-y-7 sm:grid-cols-2" stagger={0.08}>
            {aboutHighlights.map((item) => (
              <StaggerItem key={item.title} className="group relative border-t border-charcoal/12 pt-5">
                <span className="absolute -top-px left-0 h-px w-0 bg-gold transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
                <h3 className="font-serif text-xl text-charcoal transition-transform duration-500 group-hover:translate-x-1.5">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{item.text}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1} className="mt-12">
            <TextLink href="/#process">Discover our approach</TextLink>
          </Reveal>
        </div>
      </div>

      {/* Statistics */}
      <div className="container-luxe mt-28 lg:mt-36">
        <Stagger
          as="dl"
          className="grid grid-cols-2 border-y border-charcoal/12 lg:grid-cols-4"
          stagger={0.12}
        >
          {stats.map((stat, i) => (
            <StaggerItem
              key={stat.label}
              className={[
                "group relative flex flex-col-reverse gap-3 overflow-hidden px-2 py-10 sm:px-8 lg:py-14",
                i % 2 === 1 ? "border-l border-charcoal/12" : "",
                i >= 2 ? "border-t border-charcoal/12 lg:border-t-0" : "",
                i === 2 ? "lg:border-l" : "",
              ].join(" ")}
            >
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0 bg-gold/10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-full" />
              <dt className="relative text-[0.66rem] font-medium uppercase tracking-[0.22em] text-stone">{stat.label}</dt>
              <dd className="relative font-serif text-5xl leading-none text-charcoal transition-colors duration-500 group-hover:text-gold-deep sm:text-6xl lg:text-7xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </dd>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

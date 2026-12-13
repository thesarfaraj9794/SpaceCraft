import Image from "next/image";
import { images } from "@/data/images";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-white">
      <Image src={images.dubaiSkyline} alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/50" />
      <div className="container-luxe relative py-40">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.02] sm:text-7xl">
          This space hasn&apos;t been designed yet.
        </h1>
        <p className="mt-6 max-w-md text-white/65">
          The page you are looking for may have moved. Let us guide you back to our work.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/" variant="gold" size="lg">
            Return Home
          </Button>
          <Button href="/projects" variant="outlineLight" size="lg">
            View Projects
          </Button>
        </div>
      </div>
    </section>
  );
}

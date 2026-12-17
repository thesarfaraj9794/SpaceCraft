import BookingForm from "@/components/forms/BookingForm";
import BookingAside from "@/components/forms/BookingAside";
import { Reveal } from "@/components/ui/motion";

export default function Booking() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="relative overflow-hidden bg-ivory py-24 sm:py-32 lg:py-40"
    >
      {/* Soft architectural backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full border border-gold/15" />
        <div className="absolute -right-24 top-28 h-[34rem] w-[34rem] rounded-full border border-gold/10" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-beige/40 blur-[100px]" />
      </div>

      <div className="container-luxe relative">
        <Reveal tilt={8} y={60} amount={0.1}>
          <div className="grid overflow-hidden bg-white shadow-[0_50px_100px_-40px_rgba(32,33,31,0.35)] ring-1 ring-charcoal/5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <BookingAside />
            </div>
            <div className="p-6 py-12 sm:p-12 lg:col-span-7 lg:p-16">
              <BookingForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import heroImg from "@/assets/hero-room.jpg";

export default function HeroSection() {
  return (
    <section id="hero" className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      <img
        src={heroImg}
        alt="Furnished PG room at Sai Kripa PG in Sector 71, Mohali (SAS Nagar)"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl drop-shadow-lg">
          Sai Kripa PG in Mohali (SAS Nagar)
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/90 sm:text-xl">
          Your home away from home — safe, comfortable &amp; affordable
        </p>
        <p className="mt-2 text-sm text-primary-foreground/70">
          Premium Boys &amp; Girls PG in Sector 71, Mohali (SAS Nagar)
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#rooms"
            className="rounded-xl bg-warm px-8 py-3 text-base font-semibold text-warm-foreground shadow-lg transition-transform hover:scale-105"
          >
            Book a Room
          </a>
          <a
            href="#contact"
            className="rounded-xl border-2 border-primary-foreground/40 bg-primary-foreground/10 px-8 py-3 text-base font-semibold text-primary-foreground backdrop-blur transition-transform hover:scale-105 hover:bg-primary-foreground/20"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

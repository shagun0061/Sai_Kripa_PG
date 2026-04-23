import { Check, Star } from "lucide-react";

const rooms = [
  {
    title: "Single Room",
    price: "₹15,000",
    features: ["Private room", "Attached bathroom", "AC included", "Study desk & chair", "Daily housekeeping"],
    popular: false,
  },
  {
    title: "Double Sharing",
    price: "₹10,000",
    features: ["Shared with 1 roommate", "Attached bathroom", "AC included", "Personal wardrobe", "All meals included"],
    popular: true,
  },
  {
    title: "Triple Sharing",
    price: "₹6,500",
    features: ["Shared with 2 roommates", "Common bathroom", "Cooler / AC available", "Personal storage", "All meals included"],
    popular: false,
  },
];

export default function RoomsSection() {
  return (
    <section id="rooms" className="bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Room Types &amp; Pricing</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-warm" />
          <p className="mt-4 text-muted-foreground">Choose the plan that fits your budget</p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {rooms.map((r) => (
            <div
              key={r.title}
              className={`relative flex flex-col rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-lg ${
                r.popular ? "border-warm ring-2 ring-warm/30 scale-[1.03]" : "border-border"
              }`}
            >
              {r.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-warm px-4 py-1 text-xs font-bold text-warm-foreground">
                  <Star className="h-3.5 w-3.5" /> Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-card-foreground">{r.title}</h3>
              <p className="mt-2">
                <span className="text-3xl font-extrabold text-primary">{r.price}</span>
                <span className="text-sm text-muted-foreground">/month</span>
              </p>
              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {r.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-card-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-warm" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 block rounded-xl py-3 text-center text-sm font-semibold transition-colors ${
                  r.popular
                    ? "bg-warm text-warm-foreground hover:opacity-90"
                    : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

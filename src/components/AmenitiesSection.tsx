import {
  Utensils, Coffee, Moon, Wifi, Snowflake, ShieldCheck,
  WashingMachine, Bed, Flame, Zap, Sparkles, Users,
} from "lucide-react";

const amenities = [
  { icon: Coffee, title: "Breakfast", desc: "Morning meal included daily" },
  { icon: Utensils, title: "Lunch", desc: "Wholesome homemade lunch" },
  { icon: Moon, title: "Dinner", desc: "Fresh dinner every evening" },
  { icon: Wifi, title: "High-Speed WiFi", desc: "Unlimited internet access" },
  { icon: Snowflake, title: "Air Conditioning", desc: "AC rooms available" },
  { icon: ShieldCheck, title: "24/7 Security", desc: "CCTV & security guard" },
  { icon: WashingMachine, title: "Laundry Service", desc: "Washing & ironing" },
  { icon: Bed, title: "Furnished Rooms", desc: "Bed, wardrobe, study table, chair" },
  { icon: Flame, title: "Hot Water", desc: "24-hour geyser available" },
  { icon: Zap, title: "Power Backup", desc: "Inverter/generator support" },
  { icon: Sparkles, title: "Housekeeping", desc: "Daily room cleaning" },
  { icon: Users, title: "Separate Wings", desc: "Fully separate boys & girls floors" },
];

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Amenities & Benefits</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-warm" />
          <p className="mt-4 text-muted-foreground">Everything you need for a comfortable stay</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {amenities.map((a) => (
            <div
              key={a.title}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary transition-colors group-hover:bg-warm/15">
                <a.icon className="h-6 w-6 text-primary transition-colors group-hover:text-warm" />
              </div>
              <h3 className="font-semibold text-card-foreground">{a.title}</h3>
              <p className="text-sm text-muted-foreground">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

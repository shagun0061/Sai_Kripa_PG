import { Shield, MapPin, Users } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="bg-surface py-20">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">About Sai Kripa PG</h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-warm" />
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          We provide fully furnished, safe, and hygienic paying guest accommodation for boys and girls
          separately. Located in Sector 71, Mohali (SAS Nagar), Punjab, we are a trusted choice for
          students and working professionals seeking a comfortable and affordable stay.
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {[
            { icon: Shield, title: "Safe & Secure", desc: "24/7 CCTV surveillance and security guard on premises" },
            { icon: MapPin, title: "Prime Location", desc: "Sector 71, Mohali (SAS Nagar) — close to IT parks and universities" },
            { icon: Users, title: "Separate Wings", desc: "Fully separate floors for boys and girls" },
          ].map((item) => (
            <div key={item.title} className="flex flex-col items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                <item.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

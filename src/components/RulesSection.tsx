import { Clock, Ban, Eye, FileText } from "lucide-react";

const rules = [
  { icon: Clock, text: "Entry by 10:00 PM — gate closes at night for safety" },
  { icon: Ban, text: "No alcohol or smoking on premises" },
  { icon: Eye, text: "Visitors allowed in common area only" },
  { icon: FileText, text: "Valid ID proof required at the time of admission" },
];

export default function RulesSection() {
  return (
    <section id="rules" className="bg-surface py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Rules &amp; Safety</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-warm" />
          <p className="mt-4 text-muted-foreground">For the comfort and safety of all residents</p>
        </div>
        <div className="mt-10 flex flex-col gap-4">
          {rules.map((r) => (
            <div
              key={r.text}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                <r.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-card-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

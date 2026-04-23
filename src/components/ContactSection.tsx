import { useState } from "react";
import { MapPin, Phone, MessageCircle, Send } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", gender: "", roomType: "", moveIn: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted. We will contact you soon.");
    setForm({ name: "", phone: "", email: "", gender: "", roomType: "", moveIn: "", message: "" });
  };

  const inputClass =
    "w-full rounded-lg border border-input bg-card px-4 py-2.5 text-sm text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Get In Touch</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-warm" />
          <p className="mt-4 text-muted-foreground">
            Looking for a PG in Sector 71, Mohali (SAS Nagar)? Send us an enquiry and we&apos;ll get back to you.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:col-span-3">
            <div className="grid gap-4 sm:grid-cols-2">
              <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name *" required className={inputClass} />
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number *" required type="tel" className={inputClass} />
            </div>
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email Address" type="email" className={inputClass} />
            <div className="grid gap-4 sm:grid-cols-2">
              <select name="gender" value={form.gender} onChange={handleChange} required className={inputClass}>
                <option value="">Select Gender *</option>
                <option value="boy">Boy</option>
                <option value="girl">Girl</option>
              </select>
              <select name="roomType" value={form.roomType} onChange={handleChange} className={inputClass}>
                <option value="">Room Preference</option>
                <option value="single">Single Room</option>
                <option value="double">Double Sharing</option>
                <option value="triple">Triple Sharing</option>
              </select>
            </div>
            <input name="moveIn" value={form.moveIn} onChange={handleChange} type="date" placeholder="Move-in Date" className={inputClass} />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message (optional)"
              rows={3}
              className={inputClass}
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-warm px-6 py-3 text-sm font-semibold text-warm-foreground transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Send className="h-4 w-4" /> Send Enquiry
            </button>
          </form>

          {/* Contact info */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-semibold text-card-foreground">Contact Details</h3>
              <div className="mt-4 flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm text-muted-foreground">Sector 71, Mohali (SAS Nagar), Punjab, India</p>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm text-card-foreground font-medium">+91 95922 79350</p>
                    <p className="text-xs text-muted-foreground">Call us anytime</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm text-card-foreground font-medium">+91 95922 79350</p>
                    <p className="text-xs text-muted-foreground">WhatsApp us</p>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="rounded-2xl border border-border bg-secondary p-6">
              <p className="text-sm font-medium text-secondary-foreground">
                🕐 Office Hours
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Mon – Sat: 9:00 AM – 7:00 PM</p>
              <p className="text-sm text-muted-foreground">Sunday: 10:00 AM – 2:00 PM</p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}

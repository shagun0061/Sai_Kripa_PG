import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import RoomsSection from "@/components/RoomsSection";
import GallerySection from "@/components/GallerySection";
import RulesSection from "@/components/RulesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sai Kripa PG — Premium Boys & Girls PG in Mohali Sector 71" },
      { name: "description", content: "Fully furnished, safe & affordable paying guest accommodation for boys and girls in Mohali Sector 71. AC rooms, 3 meals, WiFi, 24/7 security." },
      { property: "og:title", content: "Sai Kripa PG — Premium PG in Mohali" },
      { property: "og:description", content: "Your home away from home. Safe, comfortable & affordable PG accommodation in Mohali Sector 71." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <AmenitiesSection />
      <RoomsSection />
      <GallerySection />
      <RulesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

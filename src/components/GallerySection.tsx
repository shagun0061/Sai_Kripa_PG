import galleryDining from "@/assets/gallery-dining.jpg";
import galleryCommon from "@/assets/gallery-common.jpg";
import galleryDouble from "@/assets/gallery-double.jpg";
import galleryTriple from "@/assets/gallery-triple.jpg";
import galleryExterior from "@/assets/gallery-exterior.jpg";
import heroRoom from "@/assets/hero-room.jpg";

const images = [
  { src: heroRoom, alt: "Single furnished room" },
  { src: galleryDouble, alt: "Double sharing room" },
  { src: galleryTriple, alt: "Triple sharing room" },
  { src: galleryDining, alt: "Dining area" },
  { src: galleryCommon, alt: "Common lounge area" },
  { src: galleryExterior, alt: "Building exterior" },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Gallery</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-warm" />
          <p className="mt-4 text-muted-foreground">Take a look at our spaces</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img) => (
            <div key={img.alt} className="overflow-hidden rounded-2xl shadow-sm">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={800}
                height={600}
                className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

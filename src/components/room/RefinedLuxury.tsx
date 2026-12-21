import Image from "next/image";

const pictures = [
  { src: "/images/room/luxury-1.webp", alt: "Refined Bathroom Suite Vanity" },
  { src: "/images/room/luxury-2.webp", alt: "Luxury Suite Balcony Outlook" },
];

export default function RefinedLuxury() {
  return (
    <section className="bg-black text-white relative overflow-hidden select-none">
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-16 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h2 className="text-[9vw] md:text-[6vw] xl:text-[3vw] leading-tight tracking-wide">
            Discover Refined <span className="text-secondary">Luxury</span>
          </h2>
          <div className="flex flex-col gap-4 text-[4vw] md:text-[2vw] xl:text-[1vw] text-zinc-400 leading-relaxed tracking-wide">
            <p>
              Immerse yourself in a curated environment of absolute elegance. Every corner of our resort is meticulously crafted to blend world-class contemporary design with the raw majesty of our alpine setting.
            </p>
            <p>
              This elegant retreat is thoughtfully composed to satisfy the senses. From bespoke furnishings to curated amenities, experience a seamless connection between inner comfort and natural grandeur.
            </p>
          </div>
        </div>
        <div className="lg:col-span-7 grid grid-cols-2 gap-4 md:gap-6">
          {pictures.map((picture) => (
            <div key={picture.src} className="group relative aspect-3/4 overflow-hidden border border-[#ebd0ab]/10 bg-zinc-900">
              <Image {...picture} fill className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

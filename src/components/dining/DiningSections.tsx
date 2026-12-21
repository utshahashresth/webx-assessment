import Image from "next/image";

const statementClass = "leading-[1.2] tracking-wide xl:max-w-[70%] mx-auto text-center text-white";

export function Chefs() {
  return (
    <section className="bg-black relative overflow-hidden select-none">
      <h2 className={`text-[7vw] md:text-[5vw] xl:text-[2.5vw] ${statementClass}`}>
        Our chefs prepare dishes with fresh, seasonal ingredients sourced locally, ensuring every meal is a perfect blend of tradition and flavor for your ultimate relaxation.
      </h2>
    </section>
  );
}

type VenueProps = { label: string; title: [string, string]; image: string; alt: string; imageFirst?: boolean; children: React.ReactNode };

function Venue({ label, title, image, alt, imageFirst = false, children }: VenueProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items-center">
      <div className={`order-2 ${imageFirst ? "" : "lg:order-1"} flex flex-col justify-center text-center xl:text-left space-y-3 md:space-y-6`}>
        <span className="text-secondary uppercase tracking-[0.25em] text-xs md:text-sm xl:text-[0.8vw] font-semibold">{label}</span>
        <h2 className="text-3xl md:text-4xl xl:text-[2.5vw] text-white tracking-wide uppercase">
          {title[0]}
          <br /> {title[1]}
        </h2>
        <p className="text-zinc-400 text-sm md:text-base xl:text-[1vw] leading-relaxed w-full md:max-w-[90%] md:mx-auto xl:ml-0 xl:mr-auto">{children}</p>
      </div>
      <div className={`order-1 ${imageFirst ? "" : "lg:order-2"}`}>
        <div className="relative aspect-4/3 w-full overflow-hidden bg-zinc-900">
          <Image src={image} alt={alt} fill className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

export function Venues() {
  return (
    <section className="bg-black text-white relative select-none overflow-hidden">
      <div className="flex flex-col gap-8 lg:gap-16">
        <Venue label="THE DINING ROOM" title={["A Vibrant", "Dining Ambiance"]} image="/images/dining/dining-23.webp" alt="Sophisticated Dining Ambiance">
          Step into a meticulously designed sanctuary where contemporary sophistication meets warm alpine comfort. Illuminated by custom spherical glass pendants and furnished with plush seating, our main dining room sets the perfect
          stage for an unforgettable culinary journey, whether it&apos;s an intimate dinner or a grand celebration.
        </Venue>
        <Venue label="SUNSET LOUNGE" title={["Panoramic Views", "& Alpine Serenity"]} image="/images/dining/dining-22.webp" alt="Sunset Lounge Scenic Views" imageFirst>
          Gaze out at the breathtaking Himalayan peaks as the sky is painted in hues of amber and violet. Featuring floor-to-ceiling glass windows and luxurious lounge seating, our viewing gallery provides a tranquil space to sip premium
          spirits and share stories while watching the sun set over the spectacular alpine landscape.
        </Venue>
      </div>
    </section>
  );
}

export function Cocktails() {
  return (
    <section className="px-0 py-0 h-dvh relative flex justify-center items-center">
      <Image src="/images/dining/dining-20.webp" alt="dining" fill className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-black via-black/30 to-black" />
      <h2 className={`relative z-10 text-[6vw] md:text-[5vw] xl:text-[2.5vw] ${statementClass}`}>
        Savor hand-crafted cocktails infused with local alpine botanicals, premium single malts, and fine international wines, each curated to elevate your spirits and complement your culinary journey.
      </h2>
    </section>
  );
}

export function Dishes() {
  return (
    <section className="min-h-screen relative bg-black">
      <div className="flex flex-col xl:flex-row text-center xl:text-left gap-4 xl:gap-8">
        <h2 className="xl:w-[50%] text-[10vw] md:text-[7vw] xl:text-[5vw] text-secondary uppercase leading-[1.05] tracking-tight">
          Signature
          <br /> Dishes
        </h2>
        <div className="xl:w-[50%] flex items-end">
          <p className="xl:w-[80%] text-[4vw] md:text-[2vw] xl:text-[1.1vw] text-zinc-400 leading-relaxed">
            Explore a curated selection of our finest culinary masterpieces. Blending wild alpine botanicals with refined culinary artistry, each plate is a celebration of pristine mountain flavors and modern sophistication.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-8 mt-4 xl:mt-8">
        {[1, 2, 3, 7, 8, 9].map((n, i) => (
          <div key={n} className="relative w-full overflow-hidden bg-zinc-900 aspect-square">
            <Image src={`/images/dining/dish-${n}.webp`} alt={`Dining gallery artpiece ${i + 1}`} fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}

import Image from "next/image";
import Button from "@/components/ui/Button";
import { stats } from "@/data/home";

export function Intro() {
  return (
    <div className="h-[50vh] xl:h-[80vh] flex justify-center items-center py-8 lg:py-16 pad-x">
      <p className="text-[5vw] md:text-[3vw] xl:text-[2.2vw] text-zinc-400 md:w-[80%] xl:w-[70%] mx-auto text-center">
        Nestled in the heart of the mountains, <span className="text-white">Kirant Hotel</span> is a<span className="text-white"> modern retreat</span> where adventure and luxury exist in perfect harmony. Inspired by{" "}
        <span className="text-white">the spirit of exploration</span>, the hotel offers a seamless blend of sleek design, breathtaking <span className="text-white">alpine landscapes</span>, and{" "}
        <span className="text-white">world-class comfort.</span>
      </p>
    </div>
  );
}

export function Welcome() {
  return (
    <section className="h-auto flex justify-center items-center">
      <div className="grid grid-cols-1 xl:grid-cols-2">
        <div className="space-y-4">
          <h2 className="uppercase text-[9vw] md:text-[6vw] xl:text-[3vw] text-primary leading-[1.1]">
            A Legendary Welcome
            <br />
            Every Time
          </h2>
          <div className="xl:w-[80%] space-y-4 text-[4vw] md:text-[3vw] xl:text-[1.2vw]">
            <p>
              Welcome to Kirant Hotel, where creativity meets functionality to craft spaces that inspire. With a passion for design and a commitment to excellence, we transform ordinary spaces into extraordinary experiences.
            </p>
            <p>
              From our architectural spaces that honor local craft to our meticulously designed culinary and wellness journeys, we invite you to immerse yourself in a legacy of warmth and unforgettable elegance.
            </p>
          </div>
          <Button label="About Us" href="/about" />
        </div>
        <div className="relative">
          <Image src="/images/home/reception-3.webp" alt="reception image" fill className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="w-full py-8">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-8">
        {stats.map((stat) => (
          <div key={stat.unit} className="bg-accent p-6 border border-black/5 flex flex-col justify-between gap-4">
            <div className="flex items-baseline gap-2">
              <span className="font-[Luxia-Display] text-[8vw] md:text-[6vw] xl:text-[4vw] tracking-tight">{stat.number}</span>
              <span className="text-[4vw] md:text-[2vw] xl:text-[1.25vw] text-gray-700 font-medium">{stat.unit}</span>
            </div>
            <p className="text-[3.5vw] md:text-[2vw] xl:text-[1vw] text-gray-600 font-normal leading-relaxed">{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Meditation() {
  return (
    <div className="h-dvh relative">
      {/* Eager: Safari's lazy loading starts this full-screen image too late, so it popped in on phones. */}
      <Image src="/images/wellness/meditation-1.webp" alt="meditation" fill loading="eager" className="object-cover object-center" />
      <div className="absolute inset-0 z-10 bg-black/30" />
    </div>
  );
}

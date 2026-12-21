import Button from "@/components/ui/Button";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { wellnessRows } from "@/data/wellness";

export default function WellnessRows() {
  return wellnessRows.map((row, i) => {
    const textFirst = i % 2 === 0;
    return (
      <section key={row.title} className="min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-8 overflow-hidden py-8">
        <div className={`flex flex-col justify-center items-start gap-4 ${textFirst ? "lg:order-1" : "lg:order-2"}`}>
          <h2 className="text-[12vw] md:text-[9vw] xl:text-[5.5vw] text-zinc-900 leading-[0.85]">{row.title}</h2>
          <h3 className="text-zinc-800 text-[4.5vw] md:text-[2.5vw] xl:text-[1.6vw] tracking-wide">{row.subtitle}</h3>
          <div className="space-y-4 text-zinc-700 text-[4vw] md:text-[2vw] xl:text-[1vw] leading-relaxed w-full xl:max-w-[90%] text-justify">
            {row.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          {row.button && <Button {...row.button} variant="outline-black" />}
        </div>
        <div className={`${textFirst ? "lg:order-2" : "lg:order-1"} w-full`}>
          <ParallaxImage src={row.image} alt={row.title} amount={12} className="h-[80vh]" priority={i === 0} />
        </div>
      </section>
    );
  });
}

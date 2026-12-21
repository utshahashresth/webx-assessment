import ParallaxImage from "@/components/ui/ParallaxImage";

export default function TheCalm() {
  return (
    <section className="min-h-screen flex flex-col lg:flex-row items-stretch justify-between gap-6 xl:gap-12">
      <div className="flex flex-col md:flex-row xl:flex-col justify-between w-full lg:w-[28%] gap-8">
        <div className="flex flex-col tracking-wide text-zinc-800 text-[4.4vw] md:text-[2.4vw] xl:text-[1.4vw] leading-tight">
          <span>Let yourself be</span>
          <span>carried away by</span>
          <h2 className="text-[12vw] md:text-[9vw] xl:text-[5.5vw] text-zinc-900 leading-[0.8] tracking-normal mt-2">The Calm</h2>
        </div>
        <div className="w-full max-w-[280px] lg:max-w-none">
          <ParallaxImage src="/images/wellness/wellness-image-13.webp" alt="Cold water therapy bucket shower at Kirant" amount={8} className="aspect-[3/2]" />
        </div>
      </div>
      <div className="w-full lg:w-[44%] h-[60vh] xl:h-[90vh]">
        <ParallaxImage src="/images/wellness/wellness-image-9.webp" alt="Facial skincare massage treatment at Kirant Spa" amount={8} className="h-full" priority />
      </div>
      <div className="flex flex-col md:flex-row xl:flex-col justify-between items-end w-full lg:w-[28%] gap-8">
        <div className="w-full max-w-[320px] lg:max-w-none">
          <ParallaxImage src="/images/wellness/wellness-image-15.webp" alt="Luxury shower head water streams" amount={8} className="aspect-[4/3]" />
        </div>
        <div className="flex flex-col space-y-4 w-full text-left max-w-sm xl:max-w-[90%] self-start lg:self-auto">
          <h3 className="text-zinc-800 text-[4.5vw] md:text-[2.5vw] xl:text-[2vw] leading-snug">Nourish your natural radiance</h3>
          <p className="text-zinc-700 text-[4vw] md:text-[2vw] xl:text-[1vw] leading-relaxed text-justify">
            Our signature beauty rituals combine organic mountain botanicals with rejuvenating therapies to restore your skin&apos;s youthful glow. From moisturizing facial wraps infused with wild Nepalese honey and local herbs, to
            antioxidant rich scrubs, every treatment is tailored to pamper your senses and revitalize your cells in the pure Himalayan air.
          </p>
        </div>
      </div>
    </section>
  );
}

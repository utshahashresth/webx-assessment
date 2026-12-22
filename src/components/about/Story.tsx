import Image from "next/image";
import LoopVideo from "@/components/ui/LoopVideo";

const splitClass = "bg-black text-white relative select-none px-0 py-0 grid grid-cols-1 lg:grid-cols-2 min-h-screen items-stretch overflow-hidden";
const bodyClass = "text-[4vw] md:text-[2.2vw] xl:text-[1.1vw] text-zinc-400 tracking-wide leading-relaxed";

type SplitProps = { image: string; children: React.ReactNode; shade?: string; dim?: boolean };

/** Picture on the left, fading into the text on wide screens. */
export function ImageLeft({ image, children, shade = "via-black/20" }: SplitProps) {
  return (
    <section className={splitClass}>
      <div className="relative w-full h-[50vh] lg:h-auto overflow-hidden">
        <Image src={image} alt="Reception" fill priority className="object-cover object-center" />
        <div className={`absolute inset-0 bg-linear-to-r from-transparent ${shade} to-transparent xl:to-black pointer-events-none`} />
      </div>
      <div className="flex flex-col justify-center py-8 xl:py-0 px-4 md:px-8 lg:pr-16 xl:pr-24 z-10 text-center xl:text-left">
        <div className="relative space-y-8">{children}</div>
      </div>
    </section>
  );
}

/** Picture on the right. */
export function ImageRight({ image, children, dim }: SplitProps) {
  return (
    <section className={splitClass}>
      <div className="flex flex-col justify-center px-4 md:px-8 lg:pl-16 xl:pl-24 z-10 text-center lg:text-left py-16 lg:py-0 order-2 xl:order-1">
        <div className="relative space-y-8 max-w-xl mx-auto lg:mx-0">{children}</div>
      </div>
      <div className="relative w-full h-[50vh] lg:h-auto overflow-hidden order-1 xl:order-2">
        <Image src={image} alt="Reception" fill priority className="object-cover object-center" />
        <div className="absolute inset-0 bg-linear-to-r from-transparent xl:from-black via-black/10 to-transparent pointer-events-none" />
        {dim && <div className="absolute inset-0 bg-black/30" />}
      </div>
    </section>
  );
}

export function Origins() {
  return (
    <section className="bg-black relative flex justify-center items-center">
      <div className="w-full flex flex-col gap-4 xl:gap-8 items-center relative z-10 text-center text-white">
        <p className="text-[4vw] md:text-[2.5vw] xl:text-[1.5vw] leading-[1.4] tracking-wide xl:max-w-[75%] mx-auto font-light">
          Long before modern cities rose and borders were drawn, there existed a civilization deeply rooted in nature, strength, and dignity the Kirant. The Kiranti people were not just rulers of ancient eastern Nepal. They were
          guardians of harmony between humans and the natural world. Their legacy was built on courage, simplicity, and an unspoken code of hospitality where every guest was not a stranger, but a soul to be honored.
        </p>
        <div className="h-px w-16 xl:w-[10%] mx-auto bg-white/80" />
        <h3 className="text-[6vw] md:text-[4vw] xl:text-[2vw] leading-[1.2] tracking-wide">
          Kirant Hotel is born from that very legacy.
          <br />
          This is not just a place to stay.
          <br />
          This is a place to belong.
        </h3>
      </div>
    </section>
  );
}

export function Heritage() {
  return (
    <ImageLeft image="/images/home/renaissance-painting-1.webp">
      <div className="flex items-start justify-center xl:justify-start">
        <h2 className="text-[7vw] md:text-[5vw] xl:text-[2.5vw] leading-[1.15] tracking-wide uppercase">A Heritage of Welcome</h2>
      </div>
      <div className={`${bodyClass} xl:max-w-[90%] space-y-4`}>
        <p>
          In Kiranti tradition, welcoming someone was sacred. Guests were greeted with warmth, offered the best of what the home had, and treated with quiet respect. There was no concept of excess only authenticity.
        </p>
        <p>
          At Kirant, we have transformed that timeless philosophy into a modern luxury experience. From the moment you arrive, you are not received as a customer, but as a valued presence. Every detail from the gentle greeting to the
          curated ambiance echoes the ancient spirit of Kiranti hospitality.
        </p>
      </div>
    </ImageLeft>
  );
}

export function Strength() {
  return (
    <ImageRight image="/images/home/kirant-7.webp">
      <h2 className="text-[8vw] md:text-[5vw] xl:text-[2.5vw] leading-[1.15] tracking-wide uppercase">
        Strength, Simplicity, <br className="hidden lg:block" /> and Soul.
      </h2>
      <div className={`${bodyClass} space-y-6`}>
        <p>
          The Kiranti legacy is one of exquisite artistry and profound dignity, captured in hand-carved ornaments like the ornate sirbandi and the protective jantar. More than mere adornments, these details reflect a deep-rooted
          connection to the land, balancing strength with an inviting, simple grace.
        </p>
        <p>
          At Kirant, true luxury is not loud or showy—it is felt. We translate this heritage into the texture of our hospitality, the authenticity of our space, and a refined experience defined by strength, simplicity, and soul.
        </p>
      </div>
    </ImageRight>
  );
}

export function Mountains() {
  return (
    <section className="bg-black relative flex justify-center items-center h-screen">
      <div className="absolute inset-0">
        <LoopVideo src="/videos/mountain-1.mp4" className="pointer-events-none object-cover w-full h-full" />
        <div className="absolute inset-0 bg-linear-to-b from-black via-black/10 to-black" />
      </div>
      <div className="w-full relative z-10 pad-x">
        <h2 className="text-[6vw] md:text-[4vw] xl:text-[2vw] leading-[1.4] tracking-wide xl:max-w-[75%] mx-auto text-center text-white font-light">
          The Kiranti people lived in deep connection with forests, rivers, and mountains. They did not conquer nature, they coexisted with it.
        </h2>
      </div>
    </section>
  );
}

export function Statement({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <section className="bg-black h-[50vh] xl:h-[70vh] relative flex justify-center items-center">
      <h3 className={`w-full text-[6vw] md:text-[4vw] xl:text-[3vw] tracking-wider text-center text-white ${className}`}>{children}</h3>
    </section>
  );
}

export function Living() {
  const paragraph = `${bodyClass} text-center xl:text-left xl:max-w-[90%] mx-auto xl:ml-0`;
  return (
    <ImageLeft image="/images/home/kirant-8.webp" shade="via-black/10">
      <h2 className="text-[8vw] md:text-[6vw] xl:text-[3vw] leading-[1.2] tracking-wide xl:max-w-[75%] mx-auto xl:ml-0">
        More Than a Stay, <br /> A Living Experience
      </h2>
      <p className={paragraph}>
        Every space, every curated detail, and every warm interaction at Kirant is crafted with intentionality. We believe that a true hospitality experience goes far beyond modern convenience; it is about creating moments of quiet
        beauty, where your stay becomes not just a simple resting place, but a deeply meaningful journey of discovery.
      </p>
      <p className={paragraph}>
        These narratives of heritage and hospitality are told through the genuine warmth of our hosts, the serene calm of our architecturally design-focused spaces, and the quiet luxury of absolute authenticity. Here, you are invited
        to slow down, connect with the essence of Kiranti tradition, and create your own unforgettable stories.
      </p>
    </ImageLeft>
  );
}

export function Guardians() {
  return (
    <ImageRight image="/images/home/gorkhali-2.webp" dim>
      <h2 className="text-[6vw] md:text-[4vw] xl:text-[2.2vw] leading-[1.3] tracking-wide">
        Where past and present meet, <br className="hidden lg:block" />
        tradition evolves into experience.
      </h2>
      <div className={`${bodyClass} space-y-6`}>
        <p>
          The legacy of the Gorkhas is one of legendary courage, unwavering honor, and a timeless commitment to duty. Guided by the strength of the khukuri and a quiet, steadfast resilience, these guardians of history established a
          standard of loyalty and protection that resonates across generations.
        </p>
        <p>
          At Kirant, we honor this spirit through an absolute dedication to our guests. Our service is built on the same principles of integrity, meticulous care, and deep-seated respect. Here, tradition is not merely remembered, it is
          an active promise of comfort and warmth that stays with you long after you depart.
        </p>
      </div>
    </ImageRight>
  );
}

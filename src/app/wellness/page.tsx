import LoopVideo from "@/components/ui/LoopVideo";
import TheCalm from "@/components/wellness/TheCalm";
import WellnessRows from "@/components/wellness/WellnessRows";
import WellnessSpaces from "@/components/wellness/WellnessSpaces";

export default function WellnessPage() {
  return (
    <>
      <section className="h-screen relative bg-black p-0">
        <LoopVideo src="/videos/wellness-video-1.mp4" preload="auto" className="w-full h-full object-cover pointer-events-none" />
      </section>
      <WellnessRows />
      <TheCalm />
      <WellnessSpaces />
    </>
  );
}

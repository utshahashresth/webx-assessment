import ExquisiteDining from "@/components/home/ExquisiteDining";
import Hero from "@/components/home/Hero";
import Reels from "@/components/home/Reels";
import Reviews from "@/components/home/Reviews";
import RoomSlider from "@/components/home/RoomSlider";
import { Intro, Meditation, Stats, Welcome } from "@/components/home/Welcome";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="bg-black">
        <Intro />
        <RoomSlider />
      </div>
      <Welcome />
      <Stats />
      <Meditation />
      <ExquisiteDining />
      <Reels />
      <Reviews />
    </>
  );
}

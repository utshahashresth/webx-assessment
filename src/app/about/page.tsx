import KeyholeReveal from "@/components/about/KeyholeReveal";
import { Guardians, Heritage, Living, Mountains, Origins, Statement, Strength } from "@/components/about/Story";

export default function AboutPage() {
  return (
    <>
      <KeyholeReveal />
      <Origins />
      <Heritage />
      <Strength />
      <Mountains />
      <Statement className="uppercase leading-[1.8] xl:leading-[1.4]">
        Strength in our service
        <br />
        Simplicity in our design
        <br />
        Soul in every experience
      </Statement>
      <Living />
      <Guardians />
      <Statement className="leading-[1.2]">
        This is where ancient spirit meets modern elegance.
        <br />
        This is where you don’t just visit you feel.
      </Statement>
    </>
  );
}

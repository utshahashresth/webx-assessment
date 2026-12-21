import DiningReveal from "@/components/dining/DiningReveal";
import { Chefs, Cocktails, Dishes, Venues } from "@/components/dining/DiningSections";
import ReserveTable from "@/components/dining/ReserveTable";

export default function DiningPage() {
  return (
    <>
      <DiningReveal />
      <Chefs />
      <Venues />
      <Cocktails />
      <Dishes />
      <ReserveTable />
    </>
  );
}

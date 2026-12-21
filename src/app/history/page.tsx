import { Chapters, HistoryHero, Legacy } from "@/components/history/HistoryText";
import StatueScene from "@/components/history/StatueScene";

export default function HistoryPage() {
  return (
    <>
      <HistoryHero />
      <Chapters />
      <Legacy />
      {/* After the text, so the sections its scroll triggers point at already exist. */}
      <StatueScene />
    </>
  );
}

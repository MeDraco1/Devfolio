import type { Metadata } from "next";
import EditorialPage from "@/components/EditorialPage";
import PhilosophyIntroGate from "@/components/PhilosophyIntroGate";
import PhilosophyExperience from "@/components/PhilosophyExperience";
import { writingEntries } from "@/data/writing";

export const metadata: Metadata = {
  title: "Philosophy | Draco",
  description: "Short reflections on growth, uncertainty, habits, and the bigger questions in life.",
};

const philosophies = writingEntries.filter((entry) => entry.type === "quote");

export default function PhilosophyPage() {
  return (
    <PhilosophyIntroGate>
      <EditorialPage kind="philosophy" video="/background-philosophy.mp4">
        <PhilosophyExperience entries={philosophies} />
      </EditorialPage>
    </PhilosophyIntroGate>
  );
}

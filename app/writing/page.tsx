import type { Metadata } from "next";
import EditorialPage from "@/components/EditorialPage";
import WritingExperience from "@/components/WritingExperience";
import { writings } from "@/data/writings";

export const metadata: Metadata = {
  title: "Writings | Draco",
  description: "Poems about perseverance, friendship, love, and noticing beauty.",
};

export default function WritingPage() {
  return (
    <EditorialPage kind="writing">
      <WritingExperience writings={writings} />
    </EditorialPage>
  );
}

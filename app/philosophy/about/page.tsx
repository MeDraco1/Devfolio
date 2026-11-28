import type { Metadata } from "next";
import Link from "next/link";
import EditorialPage from "@/components/EditorialPage";

export const metadata: Metadata = {
  title: "About This Section | Draco",
  description: "About the personal philosophy notes and reflections collected by Draco.",
};

export default function PhilosophyAboutPage() {
  return (
    <EditorialPage kind="philosophy" video="/background-philosophy.mp4">
      <main className="philosophy-about-main">
        <Link className="philosophy-about-back" href="/philosophy">← Back to philosophy</Link>
        <article className="philosophy-about-panel">
          <p className="philosophy-reference-kicker"><span>About this section</span><i aria-hidden="true" /></p>
          <h1>A place for<br /><em>thoughts to settle.</em></h1>
          <p className="philosophy-about-lede">This notebook gathers short reflections on growth, uncertainty, habits, and the bigger questions in life.</p>
          <p className="philosophy-about-copy">Some notes begin with a difficult moment. Others start with a small observation about learning, changing, or trying again. Together, they are a record of ideas worth keeping and returning to.</p>
          <Link className="philosophy-button philosophy-button-gold" href="/philosophy">Read the Notes <span aria-hidden="true">→</span></Link>
        </article>
      </main>
    </EditorialPage>
  );
}

import Link from "next/link";
import AmbientVideo from "@/components/AmbientVideo";
import SiteNavigation from "@/components/SiteNavigation";

type EditorialPageProps = {
  children: React.ReactNode;
  video?: string;
  kind: "about" | "documentary" | "philosophy" | "writing" | "skills" | "contact";
};

export default function EditorialPage({ children, video, kind }: EditorialPageProps) {
  return (
    <div className={`editorial-page editorial-${kind}`}>
      {video && <AmbientVideo src={video} />}
      <div className="editorial-page-shade" aria-hidden="true" />
      <SiteNavigation />
      {children}
      <footer className="editorial-footer">
        <Link href="/">← Back to the portfolio</Link>
        <span>Draco · {kind === "about" ? "About Draco" : kind === "documentary" ? "The story so far" : kind === "skills" ? "Skills & technologies" : kind === "contact" ? "Contact" : "Notes & writing"}</span>
      </footer>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import ContactDirectlyForm from "@/components/ContactDirectlyForm";
import SiteNavigation from "@/components/SiteNavigation";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact Directly | Draco",
  description: "Send a message directly to Draco.",
};

export default function ContactDirectlyPage() {
  return (
    <div className="direct-page previous-contact-page">
      <SiteNavigation />

      <main className="direct-main">
        <div className="direct-heading">
          <p className="direct-kicker">Contact <i aria-hidden="true" /> Directly</p>
          <h1>Let’s build <span>something useful.</span></h1>
          <p>Whether you have a project, an idea, or a technical question, share a little about it and I’ll get back to you.</p>
        </div>

        <section className="direct-card" aria-label="Contact form">
          <ContactDirectlyForm />
          <aside className="direct-aside">
            <span className="direct-aside-mark" aria-hidden="true">D</span>
            <p>You can also contact me through these profiles.</p>
            <div className="direct-contact-links">
              {portfolio.socialProfiles.map((profile) => (
                <a key={profile.label} href={profile.url} target="_blank" rel="noreferrer">
                  <span className="direct-social-symbol" aria-hidden="true">{profile.label === "GitHub" ? "GH" : profile.label === "X" ? "\u{1D54F}" : profile.label.slice(0, 2)}</span>
                  <span className="direct-social-copy"><strong>{profile.label}</strong><small>@{profile.username}</small></span>
                  <span className="direct-social-arrow" aria-hidden="true">{"\u2197"}</span>
                </a>
              ))}
            </div>
          </aside>
        </section>

        <p className="direct-back"><Link href="/">← Back to the portfolio</Link></p>
      </main>

      <footer className="direct-footer"><span>Draco</span><span>Independent developer</span></footer>
    </div>
  );
}

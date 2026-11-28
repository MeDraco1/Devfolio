import type { Metadata } from "next";
import Link from "next/link";
import EditorialPage from "@/components/EditorialPage";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact | Draco",
  description: "Connect with Draco through GitHub, X, or the direct contact form.",
};

export default function ContactPage() {
  return (
    <EditorialPage kind="contact">
      <main className="editorial-main contact-main">
        <header className="editorial-hero contact-hero">
          <p className="editorial-kicker">Let’s connect</p>
          <h1>Let’s build<br /><em>something together.</em></h1>
          <p className="editorial-lede">Whether you need a thoughtful interface, a working prototype, or help untangling a technical problem, I’d be glad to hear what you are working on.</p>
        </header>

        <section className="contact-route-grid" aria-label="Contact options">
          <div className="contact-route-intro">
            <span className="contact-route-status"><i aria-hidden="true" /> Available for new work</span>
            <h2>A good place to start is a conversation.</h2>
            <p>Share a little about your idea, what you are making, or what you would like to figure out.</p>
            <Link className="editorial-cta" href="/contact-directly">Contact directly <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="contact-route-socials">
            <div className="contact-route-label"><span aria-hidden="true">@</span> Find me online</div>
            {portfolio.socialProfiles.map((profile, index) => (
              <a className="contact-route-link" href={profile.url} target="_blank" rel="noreferrer" key={profile.label} style={{ "--item-index": index } as React.CSSProperties}>
                <span className="contact-route-symbol" aria-hidden="true">{profile.label === "GitHub" ? "GH" : profile.label === "X" ? "X" : profile.label.slice(0, 2)}</span>
                <span className="contact-route-copy"><strong>{profile.label}</strong><small>@{profile.username}</small></span>
                <span className="contact-route-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </EditorialPage>
  );
}

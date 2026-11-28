import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EditorialPage from "@/components/EditorialPage";
import { writings } from "@/data/writings";

type WritingPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return writings.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WritingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const writing = writings.find((entry) => entry.slug === slug);
  if (!writing) return { title: "Writing | Draco" };
  return { title: `${writing.title} | Draco`, description: writing.excerpt };
}

export default async function WritingDetailPage({ params }: WritingPageProps) {
  const { slug } = await params;
  const index = writings.findIndex((entry) => entry.slug === slug);
  if (index < 0) notFound();

  const writing = writings[index];
  const previous = writings[index - 1];
  const next = writings[index + 1];
  const stanzas = writing.content.split("\n").filter(Boolean);

  return (
    <EditorialPage kind="writing">
      <main className="writing-detail-main">
        <Link className="writing-detail-back" href="/writing">← All writings</Link>
        <article className="writing-detail-article" style={{ "--writing-image": `url('/writing-scenes/${writing.image}.webp')` } as React.CSSProperties}>
          <header className="writing-detail-header">
            <p className="writing-reference-kicker"><span>Poem</span><i aria-hidden="true" /></p>
            <h1>{writing.title}</h1>
            <p className="writing-detail-meta">{writing.category}<span aria-hidden="true">·</span>{writing.readTime} min read</p>
          </header>
          <div className="writing-detail-content">{stanzas.map((stanza, stanzaIndex) => <p key={stanzaIndex}>{stanza}</p>)}</div>
          <nav className="writing-detail-pagination" aria-label="Other writings">
            {previous ? <Link href={`/writing/${previous.slug}`}><span>Previous</span><strong>{previous.title}</strong></Link> : <span />}
            {next ? <Link href={`/writing/${next.slug}`}><span>Next</span><strong>{next.title}</strong></Link> : <Link href="/writing"><span>Back to</span><strong>All writings</strong></Link>}
          </nav>
        </article>
      </main>
    </EditorialPage>
  );
}

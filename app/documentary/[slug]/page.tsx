import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EditorialPage from "@/components/EditorialPage";
import { documentaryChapters, getDocumentaryChapter } from "@/data/documentary-chapters";

type ChapterPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return documentaryChapters.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getDocumentaryChapter(slug);
  if (!chapter) return { title: "Chapter not found | Draco" };
  return {
    title: `${chapter.title.replace(/^Chapter\s+\d+:\s*/i, "")} | Draco`,
    description: chapter.paragraphs[0],
  };
}

export default async function DocumentaryChapterPage({ params }: ChapterPageProps) {
  const { slug } = await params;
  const chapterIndex = documentaryChapters.findIndex((item) => item.slug === slug);
  if (chapterIndex < 0) notFound();

  const chapter = documentaryChapters[chapterIndex];
  const previous = documentaryChapters[chapterIndex - 1];
  const next = documentaryChapters[chapterIndex + 1];

  return (
    <EditorialPage kind="documentary">
      <main className="documentary-reading-main">
        <Link className="documentary-back-link" href="/documentary#documentary-chapters">← All documentary chapters</Link>
        <article className="documentary-reading-card">
          <p className="documentary-section-label">Chapter {chapter.number} <span>·</span> The Documentary</p>
          <h1>{chapter.title.replace(/^Chapter\s+\d+:\s*/i, "")}</h1>
          <div className="documentary-reading-rule" aria-hidden="true"><i /></div>
          <div className="documentary-reading-copy">
            {chapter.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <nav className="documentary-reading-pagination" aria-label="Chapter navigation">
            {previous ? <Link href={`/documentary/${previous.slug}`}><span>Previous chapter</span><strong>← {previous.title.replace(/^Chapter\s+\d+:\s*/i, "")}</strong></Link> : <span />}
            {next ? <Link href={`/documentary/${next.slug}`}><span>Next chapter</span><strong>{next.title.replace(/^Chapter\s+\d+:\s*/i, "")} →</strong></Link> : <Link href="/documentary#epilogue"><span>Next</span><strong>Epilogue →</strong></Link>}
          </nav>
        </article>
      </main>
    </EditorialPage>
  );
}

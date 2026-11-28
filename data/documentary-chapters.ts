import { documentary } from "@/data/documentary";

type DocumentarySection = (typeof documentary.sections)[number];
type Chapter = Extract<DocumentarySection, { type: "chapter" }>;

function isChapter(section: DocumentarySection): section is Chapter {
  return section.type === "chapter";
}

function slugify(title: string) {
  return title
    .replace(/^Chapter\s+\d+:\s*/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const documentaryChapters = documentary.sections
  .filter(isChapter)
  .map((chapter) => ({
    ...chapter,
    slug: `chapter-${chapter.number}-${slugify(chapter.title)}`,
  }));

export function getDocumentaryChapter(slug: string) {
  return documentaryChapters.find((chapter) => chapter.slug === slug);
}

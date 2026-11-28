import { writingEntries } from "@/data/writing";

const poems = writingEntries.filter((entry) => entry.type === "poem");

function toSlug(value: string) {
  return value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const writings = poems.map((poem) => {
  const words = poem.content.trim().split(/\s+/).length;
  const excerpt = poem.content.replace(/\s+/g, " ").trim();
  const image = poem.category === "Perseverance" ? "mountain" : poem.category === "Friendship & Healing" ? "doorway" : poem.category === "Love & Devotion" ? "castle" : "meadow";

  return {
    slug: toSlug(poem.title),
    title: poem.title,
    category: poem.category,
    content: poem.content,
    excerpt: excerpt.length > 138 ? `${excerpt.slice(0, 135).trimEnd()}…` : excerpt,
    readTime: Math.max(1, Math.ceil(words / 200)),
    image,
  };
});

export type Writing = (typeof writings)[number];

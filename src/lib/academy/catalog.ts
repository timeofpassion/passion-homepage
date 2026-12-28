import "server-only";
import { cache } from "react";

export type Book = { slug: string; title: string; category: string; description: string; status: "coming_soon" };
const ENDPOINT = "https://intranet.timeofpassion.com/api/public/academy";
function isBook(value: unknown): value is Book {
  if (!value || typeof value !== "object") return false;
  const b = value as Record<string, unknown>;
  return typeof b.slug === "string" && /^[a-z0-9-]+$/.test(b.slug) &&
    typeof b.title === "string" && typeof b.category === "string" &&
    typeof b.description === "string" && b.status === "coming_soon";
}
export const loadBooks = cache(async (): Promise<Book[] | null> => {
  try {
    const response = await fetch(ENDPOINT, { cache: "no-store", signal: AbortSignal.timeout(5000) });
    if (!response.ok) return null;
    const data = await response.json() as { books?: unknown };
    if (!Array.isArray(data.books) || !data.books.every(isBook)) return null;
    return data.books.map(({ slug, title, category, description, status }) => ({slug,title,category,description,status}));
  } catch { return null; }
});
export const bookBySlug = async (slug: string) => (await loadBooks())?.find(book => book.slug === slug);

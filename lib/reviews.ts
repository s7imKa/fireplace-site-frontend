import { apiFetch } from "@/lib/api";
import { demoReviews, type Review } from "@/lib/data/content";

/** Відгук у відповіді GET /reviews (лише схвалені модератором) */
type ApiReview = { id: string; name: string; rating: number; text: string; createdAt: string };

/** Як часто, с, сторінка заново запитує схвалені відгуки */
const REVALIDATE = 300;

/**
 * Схвалені відгуки для сайту: GET /reviews → [{ id, name, rating, text, createdAt }].
 * TODO: endpoint ще не реалізований у бекенді. Якщо API недоступне — порожній список, сторінка не падає.
 * У `next dev`, поки схвалених відгуків немає, показуємо демо-відгуки для верстки.
 */
export async function getReviews(): Promise<Review[]> {
  let reviews: Review[] = [];
  try {
    const data = await apiFetch<ApiReview[]>("/reviews", { next: { revalidate: REVALIDATE } });
    reviews = data.map((r) => ({ name: r.name, rating: r.rating, text: r.text, date: r.createdAt }));
  } catch {
    reviews = [];
  }
  if (reviews.length === 0 && process.env.NODE_ENV === "development") return demoReviews;
  return reviews;
}

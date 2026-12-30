"use server";

import { updateTag } from "next/cache";
import { hasSession } from "@/lib/admin/session";
import { ApiError, apiFetch } from "@/lib/api";
import { PRODUCTS_TAG, type ApiProduct } from "@/lib/products";

export type ProductInput = Omit<ApiProduct, "id" | "slug">;

/** Запит до захищених маршрутів API. Токен не залишає сервер. */
async function adminFetch<T>(path: string, init: RequestInit): Promise<{ data: T } | { error: string }> {
  if (!(await hasSession())) return { error: "Сесія закінчилася. Увійдіть знову." };
  try {
    const headers = { Authorization: `Bearer ${process.env.ADMIN_API_TOKEN}` };
    return { data: await apiFetch<T>(path, { ...init, headers }) };
  } catch (e) {
    if (!(e instanceof ApiError)) return { error: "Сервер недоступний. Спробуйте пізніше." };
    if (e.status === 401) return { error: "API відхилив запит: перевірте ADMIN_API_TOKEN." };
    const message = (e.body as { message?: string | string[] } | null)?.message;
    return { error: `Помилка ${e.status}: ${[message ?? "невідома"].flat().join("; ")}` };
  }
}

/** id = null — новий товар. Повертає текст помилки або нічого. */
export async function saveProduct(id: string | null, input: ProductInput): Promise<string | undefined> {
  const result = await adminFetch(id ? `/products/${encodeURIComponent(id)}` : "/products", {
    method: id ? "PUT" : "POST",
    body: JSON.stringify(input),
  });
  if ("error" in result) return result.error;
  updateTag(PRODUCTS_TAG);
}

export async function deleteProduct(id: string): Promise<string | undefined> {
  const result = await adminFetch(`/products/${encodeURIComponent(id)}`, { method: "DELETE" });
  if ("error" in result) return result.error;
  updateTag(PRODUCTS_TAG);
}

export async function uploadImage(form: FormData) {
  return adminFetch<{ path: string }>("/uploads", { method: "POST", body: form });
}

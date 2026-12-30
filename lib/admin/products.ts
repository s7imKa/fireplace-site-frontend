import { apiFetch } from "@/lib/api";
import type { ApiProduct } from "@/lib/products";

/** Свіжий список для адмінки: без кешу й без демо-даних, щоб не редагувати те, чого немає в базі */
export const getAdminProducts = () => apiFetch<ApiProduct[]>("/products", { cache: "no-store" });

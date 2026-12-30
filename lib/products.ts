import { apiFetch } from "@/lib/api";
import { demoProducts, type Product } from "@/lib/data/products";

/** Товар так, як його віддає GET /products: порожні поля — null */
export type ApiProduct = Omit<Product, "id" | "oldPrice" | "inStock" | "manufacturer" | "badge" | "package"> & {
  id: string;
  popular: boolean;
  oldPrice: number | null;
  inStock: boolean | null;
  manufacturer: string | null;
  badge: string | null;
  package: string[];
};

/** Мітка кешу: адмінка скидає її після кожної зміни */
export const PRODUCTS_TAG = "products";

const toProduct = (p: ApiProduct): Product => ({
  ...p,
  oldPrice: p.oldPrice ?? undefined,
  inStock: p.inStock ?? false,
  manufacturer: p.manufacturer ?? undefined,
  badge: p.badge ?? undefined,
  package: p.package.length ? p.package : undefined,
  // Товар без фото не має ламати картки
  images: p.images.length ? p.images : ["/images/scenes/topky.jpg"],
});

/** Товари для публічного сайту (лише на сервері). Якщо API недоступне — демо-дані, сторінка не падає. */
export async function getProducts(): Promise<Product[]> {
  try {
    const data = await apiFetch<ApiProduct[]>("/products", { next: { tags: [PRODUCTS_TAG], revalidate: 60 } });
    return data.map(toProduct);
  } catch {
    return demoProducts;
  }
}

export async function getProduct(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug);
}

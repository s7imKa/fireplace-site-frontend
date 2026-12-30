import { redirect } from "next/navigation";
import { ProductList } from "@/components/admin/ProductList";
import { getAdminProducts } from "@/lib/admin/products";
import { hasSession } from "@/lib/admin/session";
import { categories } from "@/lib/data/categories";

export default async function AdminPage() {
  if (!(await hasSession())) redirect("/admin/login");
  return <ProductList categories={categories} products={await getAdminProducts()} />;
}

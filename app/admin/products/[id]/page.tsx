import { notFound, redirect } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { getAdminProducts } from "@/lib/admin/products";
import { hasSession } from "@/lib/admin/session";

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  if (!(await hasSession())) redirect("/admin/login");
  const { id } = await params;
  const product = (await getAdminProducts()).find((p) => p.id === id);
  if (!product) notFound();
  return <ProductForm key={id} product={product} />;
}

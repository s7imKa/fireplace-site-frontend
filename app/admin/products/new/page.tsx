import { redirect } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { hasSession } from "@/lib/admin/session";

export default async function NewProductPage() {
  if (!(await hasSession())) redirect("/admin/login");
  return <ProductForm />;
}

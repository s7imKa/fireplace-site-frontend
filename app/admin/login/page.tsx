import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { hasSession } from "@/lib/admin/session";

export default async function AdminLoginPage() {
  if (await hasSession()) redirect("/admin");
  return <LoginForm />;
}

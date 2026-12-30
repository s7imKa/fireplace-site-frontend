"use server";

import { redirect } from "next/navigation";
import { checkPassword, createSession, deleteSession, isPasswordConfigured } from "@/lib/admin/session";

export async function login(_: string | undefined, form: FormData): Promise<string | undefined> {
  if (!isPasswordConfigured()) return "Вхід не налаштовано: задайте ADMIN_PASSWORD у .env.local.";
  if (!checkPassword(String(form.get("password") ?? ""))) {
    // Затримка сповільнює підбір пароля
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return "Неправильний пароль.";
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}

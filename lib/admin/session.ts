import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Сесія адмінки: підписана httpOnly-кука, перевіряється лише на сервері.
 * Пароль задається змінною ADMIN_PASSWORD (.env.local). Без неї вхід вимкнений.
 * TODO: коли в бекенді з'явиться авторизація, замінити на неї.
 */
const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 8;

const sign = (value: string, key: string) => createHmac("sha256", key).update(value).digest("hex");

/** Порівняння за сталий час: обидва значення спершу хешуються до однакової довжини */
const equal = (a: string, b: string) => timingSafeEqual(Buffer.from(sign(a, "cmp")), Buffer.from(sign(b, "cmp")));

export const isPasswordConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

export const checkPassword = (input: string) => {
  const password = process.env.ADMIN_PASSWORD;
  return Boolean(password) && equal(input, password!);
};

export async function createSession() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, process.env.ADMIN_PASSWORD!)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: MAX_AGE,
  });
}

export async function deleteSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function hasSession() {
  const value = (await cookies()).get(COOKIE)?.value;
  const password = process.env.ADMIN_PASSWORD;
  if (!value || !password) return false;
  const [expires, signature = ""] = value.split(".");
  return Number(expires) > Date.now() && equal(signature, sign(expires, password));
}

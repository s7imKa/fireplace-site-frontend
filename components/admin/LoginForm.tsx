"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { Form } from "@/components/ui/Form";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, undefined);

  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.25fr_1fr]">
      <div className="relative max-lg:hidden">
        <Image src="/images/scenes/hero-room.jpg" alt="" fill preload sizes="56vw" className="object-cover object-[62%_50%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-coal/90 via-transparent to-coal/30" />
        <p className="absolute bottom-12 left-12 max-w-[14em] text-4xl leading-tight font-extralight text-white">
          Каталог FireHome під вашим керуванням
        </p>
      </div>
      <div className="flex items-center justify-center px-side py-10">
        <div className="w-full max-w-90">
          <Logo />
          <Form action={action} className="mt-12 flex flex-col gap-5">
            <div>
              <p className="text-xs tracking-[0.18em] text-accent uppercase">Адмінка</p>
              <h1 className="mt-2 text-4xl font-extralight">Вхід</h1>
            </div>
            <label className="grid gap-[7px] text-[15px] font-medium">
              Пароль
              <input type="password" name="password" autoComplete="current-password" required className="field" />
            </label>
            {error && (
              <p role="alert" className="text-[15px] text-error">
                {error}
              </p>
            )}
            <Button type="submit" loading={pending} arrow>
              Увійти
            </Button>
          </Form>
          <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-snow">
            Повернутися на сайт
          </Link>
        </div>
      </div>
    </div>
  );
}

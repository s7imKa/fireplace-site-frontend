"use client";

import { Button } from "@/components/ui/Button";

/** Найчастіша причина — бекенд не запущений або недоступний */
export default function AdminError({ retry }: { retry: () => void }) {
  return (
    <div className="mx-auto max-w-110 px-side py-20 text-center">
      <h1 className="text-2xl font-light">Не вдалося отримати дані</h1>
      <p className="mt-3 text-muted">Сервер не відповідає. Перевірте, чи запущений бекенд, і спробуйте ще раз.</p>
      <Button className="mt-6" onClick={() => retry()}>
        Спробувати ще раз
      </Button>
    </div>
  );
}

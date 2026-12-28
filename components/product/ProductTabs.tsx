"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/data/products";
import { cn } from "@/lib/format";
import { site } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { chipClass } from "@/components/ui/Primitives";

export function ProductTabs({ product }: { product: Product }) {
  const tabs = [
    { id: "desc", label: "Опис" },
    { id: "package", label: "Комплектація" },
    { id: "delivery", label: "Доставка та оплата" },
    { id: "warranty", label: "Гарантія" },
  ] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("desc");

  return (
    <div className="rounded-card border border-line bg-panel p-panel">
      <div role="tablist" aria-label="Інформація про товар" className="no-scrollbar -mx-panel flex gap-2 overflow-x-auto px-panel py-1 sm:flex-wrap">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={chipClass(tab === t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className={cn("mt-6 text-lg", tab !== "desc" && "max-w-[44em]")}>
        {tab === "desc" && (
          <div className="grid gap-7 lg:grid-cols-2 lg:gap-16">
            <p className="max-w-[36em]">{product.description}</p>
            <dl className="divide-y divide-line border-y border-line text-[15px]">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted">{s.label}</dt>
                  <dd className="text-right">{s.value}</dd>
                </div>
              ))}
              {product.manufacturer && (
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted">Виробник</dt>
                  <dd className="text-right">{product.manufacturer}</dd>
                </div>
              )}
            </dl>
          </div>
        )}

        {tab === "package" &&
          (product.package?.length ? (
            <ul className="space-y-2.5">
              {product.package.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <Icon name="check" size={20} className="text-accent" />
                  {p}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">Комплектацію цієї моделі уточнюйте у менеджера — вона може залежати від постачання.</p>
          ))}

        {tab === "delivery" && (
          <div className="grid gap-5 sm:grid-cols-2">
            <InfoCard icon="truck" title="Доставка">
              Доставляємо по Україні службами доставки. Вартість і терміни розраховує менеджер під час підтвердження замовлення.
            </InfoCard>
            <InfoCard icon="card" title="Оплата">
              Спосіб оплати узгоджуємо з вами при оформленні замовлення.
            </InfoCard>
          </div>
        )}

        {tab === "warranty" && (
          <div className="space-y-4">
            <p>
              {/* Строки гарантії в демо-даних не підтверджені — повертайте warrantyMonths, коли з'являться реальні умови */}
              Гарантія на обладнання залежить від моделі: менеджер назве строк до оплати.
              {site.facts.warranty && ` На наші монтажні роботи гарантія ${site.facts.warranty}.`}
            </p>
            <p className="text-muted">
              Правильний монтаж — важлива умова довговічної роботи каміна.{" "}
              <Link href="/montazh" className="text-snow underline underline-offset-4 hover:text-accent">
                Дізнайтеся про наш монтаж
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function InfoCard({ icon, title, children }: { icon: "truck" | "card"; title: string; children: React.ReactNode }) {
  return (
    <div>
      <Icon name={icon} size={28} strokeWidth={1.2} className="text-accent" />
      <p className="mt-3 text-lg">{title}</p>
      <p className="mt-1.5 text-base text-muted">{children}</p>
    </div>
  );
}

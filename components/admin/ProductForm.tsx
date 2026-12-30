"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Form } from "@/components/ui/Form";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";
import { deleteProduct, saveProduct, uploadImage } from "@/app/admin/products/actions";
import { resizeImage } from "@/lib/admin/resize-image";
import { categories, type CategorySlug } from "@/lib/data/categories";
import type { ApiProduct } from "@/lib/products";

const MAX_MB = 5;
const label = "grid gap-[7px] text-[15px] font-medium";
const small = "min-h-10 rounded-control px-3 text-sm transition-colors hover:bg-snow/8 disabled:opacity-30";

const STOCK_OPTIONS = [
  { value: "yes", label: "В наявності" },
  { value: "no", label: "Під замовлення" },
];

/** Створення та повне редагування товару */
export function ProductForm({ product }: { product?: ApiProduct }) {
  const [images, setImages] = useState(product?.images ?? []);
  const [specs, setSpecs] = useState(
    (product?.specs ?? [{ label: "Потужність", value: "" }, { label: "ККД", value: "" }, { label: "Діаметр димоходу", value: "" }, { label: "Вага", value: "" }]).map(
      (s, key) => ({ ...s, key }),
    ),
  );
  const [nextKey, setNextKey] = useState(specs.length);
  const [error, setError] = useState<string>();
  const [uploading, setUploading] = useState(false);
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  const [saving, startSaving] = useTransition();

  /** Помилку показує на місці, інакше повертає до списку */
  const run = (action: () => Promise<string | undefined>) =>
    startSaving(async () => {
      try {
        const message = await action();
        if (message) setError(message);
        else router.push("/admin");
      } catch {
        setError("Не вдалося зв'язатися з сервером.");
      }
    });

  async function addFiles(files: File[]) {
    setUploading(true);
    setError(undefined);
    for (const file of files) {
      if (file.size > MAX_MB * 1024 * 1024) {
        setError(`${file.name}: файл більший за ${MAX_MB} МБ.`);
        continue;
      }
      try {
        const body = new FormData();
        body.append("file", await resizeImage(file));
        const result = await uploadImage(body);
        if ("error" in result) setError(`${file.name}: ${result.error}`);
        else setImages((list) => [...list, result.data.path]);
      } catch {
        setError(`${file.name}: не вдалося завантажити фото.`);
      }
    }
    setUploading(false);
  }

  const move = (from: number, to: number) =>
    setImages((list) => {
      const next = [...list];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });

  // Без action={...}: React очистив би поля після помилки збереження
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim();
    setError(undefined);
    run(() =>
      saveProduct(product?.id ?? null, {
        name: text("name"),
        category: text("category") as CategorySlug,
        price: Number(text("price")),
        oldPrice: text("oldPrice") ? Number(text("oldPrice")) : null,
        inStock: text("stock") === "yes",
        manufacturer: product?.manufacturer ?? null,
        badge: text("badge") || null,
        popular: form.has("popular"),
        powerKw: parseFloat(specs.find((s) => s.label.trim() === "Потужність")?.value.replace(",", ".") ?? "") || 0,
        description: text("description"),
        specs: specs.map((s) => ({ label: s.label.trim(), value: s.value.trim() })).filter((s) => s.label && s.value),
        package: text("package").split("\n").map((l) => l.trim()).filter(Boolean),
        images,
      }),
    );
  }

  function remove() {
    if (!product) return;
    setConfirming(false);
    run(() => deleteProduct(product.id));
  }

  return (
    <Form onSubmit={submit}>
      <header className="sticky top-0 z-30 border-b border-line bg-night/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-310 flex-wrap items-center gap-x-4 gap-y-2 px-side py-3">
          <Link href="/admin" aria-label="До списку товарів" className="grid size-11 shrink-0 place-items-center rounded-full bg-snow/7 transition-colors hover:bg-snow/12">
            <Icon name="arrowLeft" size={19} />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="text-xs tracking-[0.18em] text-accent uppercase">{product ? "Редагування" : "Створення"}</p>
            <h1 className="truncate text-xl">{product ? product.name : "Новий товар"}</h1>
          </div>
          {product && (
            <button type="button" onClick={() => setConfirming(true)} aria-label="Видалити товар" className="grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-error/12 hover:text-error">
              <Icon name="trash" size={19} />
            </button>
          )}
          <Button type="submit" disabled={uploading || saving}>
            {saving ? "Збереження..." : "Зберегти"}
          </Button>
          {error && (
            <p role="alert" className="w-full text-[15px] text-error">
              {error}
            </p>
          )}
        </div>
      </header>

      <div className="mx-auto grid max-w-310 gap-5 px-side py-7 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="grid min-w-0 gap-5">
      <Block title="Основне">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
          <label className={`${label}`}>
            Назва
            <input name="name" className="field" defaultValue={product?.name} required maxLength={150} />
          </label>
          </div>
        </div>
      </Block>

      <Block title="Фото" hint={`Перше фото — головне. JPG, PNG або WEBP до ${MAX_MB} МБ.`}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((src, i) => (
            <li key={`${src}-${i}`} className={i === 0 ? "col-span-2 row-span-2" : undefined}>
              <span className="relative block aspect-square overflow-hidden rounded-control bg-coal">
                <Image src={src} alt={`Фото ${i + 1}`} fill sizes={i === 0 ? "600px" : "200px"} className="object-cover" />
                {i === 0 && <span className="absolute top-2 left-2 rounded-full bg-bright px-2 py-0.5 text-xs text-on-bright">Головне</span>}
              </span>
              <span className="mt-1 flex justify-between">
                <button type="button" aria-label="Перемістити лівіше" disabled={i === 0} onClick={() => move(i, i - 1)} className={small}>
                  <Icon name="arrowLeft" size={16} />
                </button>
                <button type="button" onClick={() => setImages(images.filter((_, n) => n !== i))} className={`${small} text-error`}>
                  Прибрати
                </button>
                <button type="button" aria-label="Перемістити правіше" disabled={i === images.length - 1} onClick={() => move(i, i + 1)} className={small}>
                  <Icon name="arrowRight" size={16} />
                </button>
              </span>
            </li>
          ))}
          <li>
            <label className="grid aspect-square cursor-pointer place-items-center rounded-control border border-dashed border-line-strong p-3 text-center text-sm text-muted focus-within:outline-2 focus-within:outline-accent hover:text-snow">
              {uploading ? "Завантаження..." : "+ Додати фото"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                disabled={uploading}
                className="sr-only"
                onChange={(e) => {
                  addFiles(Array.from(e.target.files ?? []));
                  e.target.value = "";
                }}
              />
            </label>
          </li>
        </ul>
      </Block>

      <Block title="Опис і комплектація">
        <label className={label}>
          Опис
          <textarea name="description" className="field h-auto! py-3" rows={6} maxLength={5000} defaultValue={product?.description} />
        </label>
        <label className={`${label} mt-4`}>
          Комплектація (кожен пункт з нового рядка)
          <textarea name="package" className="field h-auto! py-3" rows={5} defaultValue={product?.package.join("\n")} />
        </label>
      </Block>

      <Block title="Характеристики" hint="Перші шість показуються поруч із ціною. Порожні рядки не зберігаються.">
        <ul className="grid gap-2">
          {specs.map((s, i) => (
            <li key={s.key} className="grid grid-cols-[1fr_1fr_auto] gap-2">
              {(["label", "value"] as const).map((field) => (
                <input
                  key={field}
                  className="field"
                  aria-label={`${field === "label" ? "Назва" : "Значення"} характеристики ${i + 1}`}
                  placeholder={field === "label" ? "Назва" : "Значення"}
                  maxLength={field === "label" ? 100 : 200}
                  value={s[field]}
                  onChange={(e) => setSpecs(specs.map((x) => (x.key === s.key ? { ...x, [field]: e.target.value } : x)))}
                />
              ))}
              <button type="button" aria-label={`Видалити характеристику ${i + 1}`} onClick={() => setSpecs(specs.filter((x) => x.key !== s.key))} className={small}>
                <Icon name="close" size={18} />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            setSpecs([...specs, { key: nextKey, label: "", value: "" }]);
            setNextKey(nextKey + 1);
          }}
          className={`${small} mt-2`}
        >
          + Додати характеристику
        </button>
      </Block>

        </div>
        <aside className="grid gap-5 lg:sticky lg:top-24">
      <Block title="Ціна">
        <div className="grid gap-4">
          <label className={label}>
            Ціна, грн
            <input name="price" type="number" min={0} step={1} className="field" defaultValue={product?.price} required />
          </label>
          <label className={label}>
            Стара ціна, грн (для знижки)
            <input name="oldPrice" type="number" min={0} step={1} className="field" defaultValue={product?.oldPrice ?? ""} />
          </label>
        </div>
      </Block>

      <Block title="Продаж">
        <div className="grid gap-4">
          <div className={label}>
            <span aria-hidden="true">Категорія</span>
            <Select name="category" label="Категорія" options={categories.map((c) => ({ value: c.slug, label: c.title }))} defaultValue={product?.category ?? categories[0].slug} />
          </div>
          <div className={label}>
            <span aria-hidden="true">Наявність</span>
            <Select name="stock" label="Наявність" options={STOCK_OPTIONS} defaultValue={product?.inStock ? "yes" : "no"} />
          </div>
          <label className={label}>
            Позначка (напр. «Новинка»)
            <input name="badge" className="field" defaultValue={product?.badge ?? ""} maxLength={40} />
          </label>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
            <input name="popular" type="checkbox" defaultChecked={product?.popular} className="size-5 accent-(--accent)" />
            Показувати в «Популярних» на головній
          </label>
        </div>
      </Block>
        </aside>
      </div>
      {product && (
        <ConfirmDialog
          open={confirming}
          title="Видалити товар?"
          text={`«${product.name}» зникне з каталогу. Дію не можна скасувати.`}
          onConfirm={remove}
          onClose={() => setConfirming(false)}
        />
      )}
    </Form>
  );
}

function Block({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="rounded-card bg-panel p-[clamp(20px,2.2vw,32px)]">
      <h2 className="text-lg font-normal tracking-normal">{title}</h2>
      {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

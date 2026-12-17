/**
 * Глобальні дані сайту.
 * TODO: замініть контакти на реальні дані компанії (зараз — значення з дизайн-референсу).
 */
export const site = {
  name: "FireHome",
  tagline: "Каміни, печі та професійний монтаж",
  phone: "+38 (050) 123-45-67",
  phoneHref: "tel:+380501234567",
  email: "info@firehome.ua",
  address: "м. Київ, вул. Промислова, 12",
  hours: "Щодня 9:00–20:00",
  /** Посилання на соцмережі. Порожній масив — блок не показується. */
  socials: [] as { label: string; href: string }[],
  /** Месенджери. TODO: номер — плейсхолдер, замініть на реальні посилання компанії */
  messengers: [
    { label: "Viber", icon: "viber", href: "viber://chat?number=%2B380501234567" },
    { label: "Telegram", icon: "telegram", href: "https://t.me/+380501234567" },
  ] as { label: string; icon: "viber" | "telegram"; href: string }[],
  /**
   * Факти про компанію, які бачить клієнт. Кожен — в одному місці, щоб тексти на сторінках не суперечили один одному.
   * null — не підтверджено: відповідний текст не показується. Вписуйте лише перевірені значення.
   */
  facts: {
    /** Строк гарантії на монтаж, напр. "24 міс." */
    warranty: "10 років" as string | null,
    /** Регіон монтажу, напр. "Київ та область" */
    serviceArea: null as string | null,
    /** Мінімальна ціна каміна, напр. "18 000 грн" */
    priceFrom: null as string | null,
    /** Тривалість монтажу, напр. "1–2 дні" */
    installTime: null as string | null,
    /** Строк доставки, напр. "2–3 дні" */
    deliveryTime: null as string | null,
    /** Як швидко передзвонюємо, напр. "15 хвилин" */
    callbackTime: null as string | null,
  },
};

export const mainNav = [
  { label: "Каталог", href: "/catalog" },
  { label: "Монтаж", href: "/montazh" },
  { label: "Доставка", href: "/#delivery" },
  { label: "Контакти", href: "/#contacts" },
];

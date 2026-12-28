import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";
import { RevealHeading, RiseBlock } from "@/components/ui/ScrollReveal";
import { site } from "@/lib/site";

const { deliveryTime } = site.facts;

const items: { icon: IconName; title: string; text: string }[] = [
  { icon: "truck", title: "По всій Україні", text: "Відправляємо обладнання службами доставки." },
  {
    icon: "clock",
    title: deliveryTime ? `Строк: ${deliveryTime}` : "Вартість і строки",
    text: "Менеджер розраховує їх під час підтвердження замовлення.",
  },
  { icon: "card", title: "Оплата", text: "Спосіб оплати узгоджуємо з вами при оформленні." },
];

/** Доставка та оплата: ціль пункту меню «Доставка» */
export function Delivery() {
  return (
    <section id="delivery" aria-labelledby="delivery-title" className="mt-section">
      <RevealHeading className="mb-6.5">
        <SectionHeading label="Доставка" title="Доставка та оплата" id="delivery-title" />
      </RevealHeading>
      {/* gap-px на фоні лінії малює розділювачі за будь-якої кількості колонок */}
      <RiseBlock>
        <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line-solid md:grid-cols-3">
          {items.map((it) => (
            <li key={it.title} className="bg-panel p-6 sm:p-7">
              <Icon name={it.icon} size={28} strokeWidth={1.2} className="text-accent" />
              <h3 className="mt-5 text-lg">{it.title}</h3>
              <p className="mt-1.5 max-w-[30em] text-[15px] leading-normal text-muted">{it.text}</p>
            </li>
          ))}
        </ul>
      </RiseBlock>
    </section>
  );
}

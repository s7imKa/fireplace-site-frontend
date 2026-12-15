import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Primitives";

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "cart", title: "Ви оформлюєте замовлення", text: "Додаєте товар у кошик або залишаєте заявку на дзвінок." },
  { icon: "consult", title: "Менеджер підтверджує", text: "Розраховує вартість доставки та узгоджує з вами спосіб оплати." },
  { icon: "truck", title: "Доставка за 2–3 дні", text: "Відправляємо службами доставки по всій Україні." },
];

export function Delivery() {
  return (
    <section id="delivery" aria-labelledby="delivery-title" className="scroll-mt-20 bg-warm-bg pb-16 lg:pb-26">
      <div className="container-x">
        <SectionHeading eyebrow="Як це працює" title="Доставка та оплата" id="delivery-title" />

        <ol className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="card-pad-md group relative overflow-hidden rounded-lg bg-white transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lift">
              {/* Великий номер — декоративний, порядок і так передає <ol> */}
              <span aria-hidden="true" className="pointer-events-none absolute -top-3 right-1 -rotate-12 font-display text-[120px] leading-none font-bold text-warm-bg transition-[color,rotate,scale] duration-500 ease-out select-none group-hover:scale-105 group-hover:-rotate-6 group-hover:text-warm-beige">
                0{i + 1}
              </span>
              <span className="relative grid size-12 place-items-center rounded-md bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                <Icon name={s.icon} size={24} />
              </span>
              <h3 className="relative mt-8 font-display text-[17px] font-semibold">{s.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-text-secondary">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "compass", title: "Допомога у виборі", text: "Підберемо модель під ваш простір" },
  { icon: "tools", title: "1–2 дні", text: "На монтаж під ключ" },
  { icon: "consult", title: "Консультація спеціалістів", text: "Відповімо на технічні питання" },
  { icon: "truck", title: "2–3 дні", text: "Доставка по всій Україні" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-graphite text-white min-h-svh">
      {/* Фото */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-living-room.png"
          alt="Сучасна вітальня з вбудованим каміном у кам’яному порталі"
          fill
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[74%_center] lg:object-center"
        />
        {/* Затемнення для читабельності */}
        <div className="absolute inset-0 bg-linear-to-r from-black/55 via-black/40 sm:from-black/85 to-black/5" />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/5 to-black/30" />
      </div>
      {/* Тепле світіння від вогню */}
      <div aria-hidden="true" className="pointer-events-none absolute right-[18%] bottom-[22%] -z-10 hidden size-105 rounded-full bg-accent/20 blur-[120px] lg:block" />

      <div className="container-x flex min-h-[max(100svh,40rem)] flex-col justify-between pt-28 sm:min-h-[max(100svh,43.75rem)] lg:pt-19">
        <div className="flex flex-1 items-center py-10 lg:py-16">
          <div className="max-w-200 animate-fade-up">
            <p className="eyebrow mb-5 flex items-center gap-3 text-white/85">
              <span className="h-px w-8 bg-accent" />
              Каміни · Печі · Монтаж
            </p>
            <h1 id="hero-title" className="text-[34px] leading-[1.1] font-bold sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
              Каміни, які створюють <span className="text-accent">затишок</span> у вашому домі
            </h1>
            <p className="mt-6 max-w-125 text-[15px] leading-relaxed text-white/85 sm:text-[17px]">
              Підберемо камін під ваш простір і бюджет та змонтуємо під ключ з гарантією 5 років. Каміни від 18 000 грн.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#contacts" size="lg" arrow>
                Підібрати камін за 1 хв
              </ButtonLink>
              <ButtonLink href="/catalog" variant="outlineLight" size="lg">
                Каталог
              </ButtonLink>
            </div>
            <p className="mt-5 flex items-center gap-2.5 text-[13px] leading-snug text-white/80 sm:text-sm">
              <Icon name="checkCircle" size={18} className="shrink-0 text-accent" />
              Безкоштовна консультація з підбору каміна
            </p>
          </div>
        </div>

        {/* Ряд переваг */}
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 py-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15 lg:py-8">
          {benefits.map((b) => (
            <li key={b.title} className="flex items-start gap-3 lg:items-center lg:gap-4 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <Icon name={b.icon} size={32} strokeWidth={1.25} className="size-7 shrink-0 text-accent lg:size-8" />
              <span>
                <span className="block font-display text-[13px] leading-tight font-semibold text-white sm:text-[15px]">{b.title}</span>
                <span className="mt-1 block text-xs leading-snug text-white/70 sm:text-[13px]">{b.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

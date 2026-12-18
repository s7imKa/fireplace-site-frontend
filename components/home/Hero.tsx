import Image from "next/image";
import { site } from "@/lib/site";
import { Icon, type IconName } from "@/components/ui/Icon";
import { DrawLine, HeroScene, HeroTitle, Reveal, RevealButton, RevealButtons, RevealItem } from "./HeroMotion";

const { facts } = site;

// Строки показуємо лише підтверджені (lib/site.ts → facts), інакше — загальне формулювання
const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "compass", title: "Допомога у виборі", text: "Підберемо модель під ваш простір" },
  facts.installTime
    ? { icon: "tools", title: facts.installTime, text: "На монтаж під ключ" }
    : { icon: "tools", title: "Монтаж під ключ", text: "Від заміру до першого розпалу" },
  { icon: "consult", title: "Консультація спеціалістів", text: "Відповімо на технічні питання" },
  facts.deliveryTime
    ? { icon: "truck", title: facts.deliveryTime, text: "Доставка по всій Україні" }
    : { icon: "truck", title: "Доставка", text: "По всій Україні" },
];

const titleWords = [
  { text: "Каміни," },
  { text: "які" },
  { text: "створюють" },
  { text: "затишок", accent: true },
  { text: "у" },
  { text: "вашому" },
  { text: "домі" },
];

export function Hero() {
  return (
    <HeroScene
      media={
        <>
          <Image
            src="/images/hero-cozy-fireplace.jpg"
            alt="Живий вогонь у каміні з кам’яним порталом, пледи на передньому плані"
            fill
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[55%_center] lg:object-center"
          />
          {/* Затемнення для читабельності */}
          <div className="absolute inset-0 bg-linear-to-r from-black/55 via-black/40 sm:from-black/85 to-black/5" />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/5 to-black/30" />
        </>
      }
    >
      <div className="container-x flex min-h-[max(100svh,40rem)] flex-col justify-between pt-28 sm:min-h-[max(100svh,43.75rem)] lg:pt-19">
        <div className="flex flex-1 items-center py-10 lg:py-16">
          <Reveal step={0.28} className="max-w-200">
            {/* opacity-(--hero-fade): блоки гаснуть при прокрутці (див. HeroScene) */}
            <div className="opacity-(--hero-fade)">
            <RevealItem as="p" from="left" className="eyebrow mb-5 flex items-center gap-3 text-white/85">
              <DrawLine delay={0.1} className="h-px w-8 shrink-0 bg-accent" />
              Каміни · Печі · Монтаж
            </RevealItem>
            <HeroTitle
              id="hero-title"
              words={titleWords}
              className="text-[34px] leading-[1.1] font-bold sm:text-5xl lg:text-[58px] lg:leading-[1.06]"
            />
            <RevealItem as="p" className="mt-6 max-w-125 text-[15px] leading-relaxed text-white/85 sm:text-[17px]">
              Підберемо камін під ваш простір і бюджет та змонтуємо під ключ
              {facts.warranty && ` з гарантією ${facts.warranty}`}.{facts.priceFrom && ` Каміни від ${facts.priceFrom}.`}
            </RevealItem>
            </div>
            <RevealButtons className="mt-9 flex flex-col gap-3 sm:flex-row">
              <RevealButton href="/catalog" arrow>
                Переглянути каталог
              </RevealButton>
              {/* Скляна кнопка: щільніша рамка й розмиття фону — помітна на яскравому полум’ї.
                  Предки кнопки не мають змінювати opacity (див. HeroScene), інакше backdrop-blur зникає */}
              <RevealButton href="/montazh#order" variant="outlineLight" className="border-white/70 bg-black/20 backdrop-blur-sm">
                Замовити монтаж
              </RevealButton>
            </RevealButtons>
            <div className="opacity-(--hero-fade)">
            <RevealItem as="p" className="mt-5 text-[13px] leading-snug text-white/80 sm:text-sm">
              <a
                href="#contacts"
                className="inline-flex min-h-11 items-center gap-2.5 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-accent"
              >
                <Icon name="checkCircle" size={18} className="shrink-0 text-accent" />
                Безкоштовна консультація з підбору каміна
              </a>
            </RevealItem>
            </div>
          </Reveal>
        </div>

        {/* Ряд переваг: спершу прокреслюється розділова лінія, потім знизу виринають пункти */}
        <Reveal delay={0.9} step={0.1} className="opacity-(--hero-fade)">
          <DrawLine delay={0.6} className="h-px w-full bg-white/15" />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 py-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15 lg:py-8">
          {benefits.map((b) => (
            <RevealItem as="li" key={b.title} className="flex items-start gap-3 lg:items-center lg:gap-4 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <Icon name={b.icon} size={32} strokeWidth={1.25} className="size-7 shrink-0 text-accent lg:size-8" />
              <span>
                <span className="block font-display text-[13px] leading-tight font-semibold text-white sm:text-[15px]">{b.title}</span>
                <span className="mt-1 block text-xs leading-snug text-white/70 sm:text-[13px]">{b.text}</span>
              </span>
            </RevealItem>
          ))}
          </ul>
        </Reveal>
      </div>
    </HeroScene>
  );
}

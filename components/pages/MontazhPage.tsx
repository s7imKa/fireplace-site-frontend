import Image from "next/image";
import { site } from "@/lib/site";
import { works } from "@/lib/data/content";
import { SectionHeading, sectionHead } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero, pageHeroTitle } from "@/components/ui/PageHero";
import { BurntEdge } from "@/components/ui/BurntEdge";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { InViewGroup, ParallaxPhoto, RevealHeading, RevealMask, RevealText, RiseBlock } from "@/components/ui/ScrollReveal";
import { Reveal, RevealButton, RevealButtons, RevealItem } from "@/components/home/HeroMotion";
import { RequestPanel } from "@/components/forms/RequestPanel";
import { Faq } from "@/components/montazh/Faq";

const services: { icon: IconName; title: string; text: string }[] = [
  { icon: "flame", title: "Каміни", text: "Встановлення камінів і облицювання порталів" },
  { icon: "firebox", title: "Камінні топки", text: "Вбудовування топок у новий чи наявний портал" },
  { icon: "stove", title: "Печі", text: "Монтаж окремо стоячих печей та підключення" },
  { icon: "pipe", title: "Димохідні системи", text: "Підбір і монтаж димоходів під обладнання" },
];

const stages = [
  { title: "Заявка та консультація", text: "Обговорюємо задачу, приміщення та побажання щодо обладнання." },
  { title: "Виїзд і замір", text: "Оглядаємо об’єкт, перевіряємо умови для монтажу та димоходу." },
  { title: "Підбір рішення", text: "Пропонуємо обладнання, димохід і формат облицювання, узгоджуємо кошторис." },
  { title: "Монтаж", text: "Встановлюємо обладнання та димохідну систему з дотриманням вимог безпеки." },
  { title: "Запуск і інструктаж", text: "Проводимо перший розпал і пояснюємо правила експлуатації." },
];

const advantages: { title: string; text: string }[] = [
  { title: "Рішення під ваш простір", text: "Підбираємо обладнання з урахуванням площі, планування та інтер’єру." },
  { title: "Безпека на першому місці", text: "Монтаж і димохід — відповідно до вимог пожежної безпеки." },
  { title: "Обладнання й монтаж разом", text: "Товар і роботи — в одному замовленні, без пошуку підрядників." },
  { title: "Супровід після запуску", text: "Консультуємо щодо експлуатації та догляду за каміном." },
];

const orderIncludes = ["Консультація щодо обладнання та димоходу", "Розрахунок вартості після заміру", "Монтаж і перший розпал"];

export function MontazhPage() {
  return (
    <>
      {/* Hero прокручується повільніше (паралакс), «Що ми робимо» наїжджає на нього «шторкою», як на головній.
          overflow-clip не дає зсунутому Hero вийти за межі обгортки */}
      <div className="relative overflow-clip">
        <PageHero
          curtain
          image="/images/scenes/installer.jpg"
          alt="Майстер кріпить димохід до печі"
          imageClassName="object-[62%_50%] sm:object-center"
        >
          <Reveal className="min-w-0">
            {/* Згасання при скролі — на тексті, а не на обгортці кнопок: інакше зникає backdrop-blur (див. HeroScene) */}
            <div className="opacity-(--hero-fade)">
              <RevealItem as="p" className="text-[15px]">
                Послуги FireHome
              </RevealItem>
              <RevealItem>
                <h1 id="hero-title" className={`mt-3.5 max-w-[11em] ${pageHeroTitle}`}>
                  Монтаж камінів під&nbsp;ключ
                </h1>
              </RevealItem>
              <RevealItem as="p" className="mt-5 max-w-[34em] text-sand">
                Від консультації та заміру до першого розпалу. Встановлюємо каміни, топки, печі та димоходи з дотриманням вимог безпеки.
              </RevealItem>
            </div>
            <RevealButtons className="mt-7.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <RevealButton href="/montazh#order" arrow>
                Замовити монтаж
              </RevealButton>
              <RevealButton href={site.phoneHref} variant="outline" className="bg-black/20 backdrop-blur-sm">
                {site.phone}
              </RevealButton>
            </RevealButtons>
          </Reveal>
        </PageHero>

        {/* ЩО МОНТУЄМО: «шторка», тому має власний фон і z-index */}
        <section aria-labelledby="mz-services" className="relative z-10 bg-night pt-section">
          <BurntEdge />
          <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.16fr] lg:gap-grid">
            <div className="lg:py-2.5">
              <RevealHeading>
                <SectionHeading label="Що ми робимо" id="mz-services" title="Один підрядник для всього, що пов’язано з вогнем у домі" />
              </RevealHeading>
              <p className="mt-4.5 mb-6.5 max-w-[32em] text-muted">
                Працюємо з обладнанням з нашого каталогу та підбираємо до нього димохідну систему.
              </p>
              <ButtonLink href="/catalog" variant="outline" arrow>
                Обрати обладнання
              </ButtonLink>
            </div>
            <div className="rounded-card border border-line bg-panel p-[clamp(24px,3vw,46px)]">
              <ul className="grid grid-cols-2 gap-x-4.5 gap-y-6 sm:gap-x-8.5 sm:gap-y-7">
                {services.map((s) => (
                  <li key={s.title}>
                    <Icon name={s.icon} size={28} strokeWidth={1.2} className="text-accent" />
                    <h3 className="mt-4 text-lg font-medium tracking-normal">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-normal text-muted">{s.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <div className="wrap">
        {/* ЕТАПИ */}
        <section id="steps" aria-labelledby="mz-stages" className="mt-section">
          <InViewGroup className={sectionHead}>
            <RevealMask>
              <SectionHeading label="Як ми працюємо" id="mz-stages" title="Етапи монтажу" />
            </RevealMask>
            <RevealText>
              <p className="max-w-[26em] text-muted">Прозорий процес: ви знаєте, що відбувається на кожному кроці.</p>
            </RevealText>
          </InViewGroup>
          {/* gap-px на фоні лінії малює розділювачі за будь-якої кількості колонок */}
          <RiseBlock>
            <ol className="grid gap-px overflow-hidden rounded-card border border-line bg-line-solid sm:grid-cols-2 lg:grid-cols-5">
              {stages.map((s, i) => (
                <li key={s.title} className="bg-panel px-6 pt-6.5 pb-7.5 sm:last:col-span-2 lg:last:col-span-1">
                  <span aria-hidden="true" className="text-[40px] leading-none font-display tracking-[-0.02em] text-accent">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 mb-2 text-lg lg:mt-11">{s.title}</h3>
                  <p className="text-[15px] leading-normal text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </RiseBlock>
        </section>

        {/* ПЕРЕВАГИ */}
        <section aria-labelledby="mz-adv" className="mt-section">
          <RiseBlock className="grid overflow-hidden rounded-block border border-line lg:grid-cols-[1.16fr_1fr]">
            <div className="relative aspect-5/4 lg:aspect-auto lg:min-h-115">
              <ParallaxPhoto>
                <Image
                  src="/images/scenes/stone.jpg"
                  alt="Камін з дровником у вітальні"
                  fill
                  sizes="(min-width:1024px) 54vw, 100vw"
                  className="object-cover"
                />
              </ParallaxPhoto>
            </div>
            <div className="min-w-0 bg-cream p-[clamp(26px,3.4vw,54px)] text-ink">
              <SectionHeading label="Чому FireHome" id="mz-adv" title="Монтаж, якому можна довірити свій дім" className="mb-6.5" />
              <ul>
                {advantages.map((a) => (
                  <li key={a.title} className="border-t border-cream-line py-4">
                    <h3 className="text-lg font-semibold tracking-normal">{a.title}</h3>
                    <p className="mt-1 text-[15px] text-ink-soft">{a.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </RiseBlock>
        </section>

        {/* ГАЛЕРЕЯ */}
        <section aria-labelledby="mz-gallery" className="mt-section">
          <InViewGroup className={sectionHead}>
            <RevealMask>
              <SectionHeading label="Галерея" id="mz-gallery" title="Каміни в інтер’єрі" />
            </RevealMask>
            {works.illustrative && (
              <RevealText>
                <p className="max-w-[26em] text-muted">Фото ілюстративні — тут з’являться реалізовані об’єкти FireHome</p>
              </RevealText>
            )}
          </InViewGroup>
          <PhotoGallery photos={works.items} layout="mosaic" />
        </section>

        {/* FAQ */}
        <section aria-labelledby="mz-faq" className="mt-section grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-10">
          <div>
            <RevealHeading>
              <SectionHeading label="FAQ" id="mz-faq" title="Часті питання" />
            </RevealHeading>
            <p className="mt-3.5 text-muted">Не знайшли відповідь? Зателефонуйте — розповімо детально.</p>
            <a href={site.phoneHref} className="inline-flex min-h-11 items-center text-[15px] font-semibold transition-colors hover:text-accent">
              {site.phone}
            </a>
          </div>
          <RiseBlock>
            <Faq />
          </RiseBlock>
        </section>

        {/* ФОРМА */}
        <RequestPanel
          id="order"
          label="Заявка на монтаж"
          title="Розкажіть про ваш проєкт"
          text="Залиште ім’я та телефон — передзвонимо, уточнимо деталі та домовимося про виїзд на замір."
          formTitle="Замовити консультацію"
          submitLabel="Замовити консультацію"
        >
          <ul className="mt-7.5">
            {orderIncludes.map((text) => (
              <li key={text} className="flex gap-3 border-t border-cream-line py-3 font-medium">
                <Icon name="check" size={20} className="mt-0.5 shrink-0" />
                {text}
              </li>
            ))}
          </ul>
        </RequestPanel>
      </div>
    </>
  );
}

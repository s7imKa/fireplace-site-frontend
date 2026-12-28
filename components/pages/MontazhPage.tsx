import Image from "next/image";
import { site } from "@/lib/site";
import { works } from "@/lib/data/content";
import { SectionHeading, sectionHead } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { OfferCard } from "@/components/ui/OfferCard";
import { PageHero, pageHeroTitle } from "@/components/ui/PageHero";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { InViewGroup, RevealCard } from "@/components/ui/ScrollReveal";
import { RequestPanel } from "@/components/forms/RequestPanel";
import { Faq } from "@/components/montazh/Faq";

const services: { icon: IconName; title: string; text: string }[] = [
  { icon: "flame", title: "Каміни", text: "Встановлення камінів і облицювання порталів" },
  { icon: "firebox", title: "Камінні топки", text: "Вбудовування топок у новий чи наявний портал" },
  { icon: "wrench", title: "Печі", text: "Монтаж окремо стоячих печей та підключення" },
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
      <PageHero
        image="/images/scenes/installer.jpg"
        alt="Майстер кріпить димохід до печі"
        imageClassName="object-[62%_50%] sm:object-center"
        className="sm:min-h-[min(880px,100svh)]"
      >
        <div className="min-w-0 animate-fade-up">
          <p className="text-[15px]">Послуги FireHome</p>
          <h1 className={`mt-3.5 max-w-[11em] ${pageHeroTitle}`}>Монтаж камінів і&nbsp;димохідних систем під ключ</h1>
          <p className="mt-5 max-w-[34em] text-sand">
            Від консультації та заміру до першого розпалу. Встановлюємо каміни, топки, печі та димоходи з дотриманням вимог безпеки.
          </p>
          <div className="mt-7.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/montazh#order" arrow>
              Замовити монтаж
            </ButtonLink>
            <ButtonLink href="/#contacts" variant="outline">
              Отримати консультацію
            </ButtonLink>
            <a href={site.phoneHref} className="inline-flex min-h-[50px] items-center justify-center px-6 text-[15px] font-medium whitespace-nowrap transition-colors hover:text-accent">
              {site.phone}
            </a>
          </div>
        </div>
        <OfferCard href="/montazh#steps" image="/images/scenes/fire-portal.jpg" eyebrow="Останній крок" title="Перший розпал" />
      </PageHero>

      <div className="wrap">
        {/* ЩО МОНТУЄМО */}
        <section aria-labelledby="mz-services" className="mt-section grid gap-8 lg:grid-cols-[1fr_1.16fr] lg:gap-grid">
          <div className="lg:py-2.5">
            <SectionHeading label="Що ми робимо" id="mz-services" title="Один підрядник для всього, що пов’язано з вогнем у домі" />
            <p className="mt-4.5 mb-6.5 max-w-[32em] text-muted">
              Працюємо з обладнанням з нашого каталогу та підбираємо до нього димохідну систему.
            </p>
            <ButtonLink href="/catalog" variant="outline" arrow>
              Обрати обладнання
            </ButtonLink>
          </div>
          <div className="rounded-card bg-cream p-[clamp(24px,3vw,46px)] text-ink">
            <InViewGroup as="ul" className="grid grid-cols-2 gap-x-4.5 gap-y-6 sm:gap-x-8.5 sm:gap-y-7">
              {services.map((s) => (
                <RevealCard key={s.title}>
                  <Icon name={s.icon} size={28} strokeWidth={1.2} />
                  <h3 className="mt-4 text-lg font-medium tracking-normal">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-normal text-ink-soft">{s.text}</p>
                </RevealCard>
              ))}
            </InViewGroup>
          </div>
        </section>

        {/* ЕТАПИ */}
        <section id="steps" aria-labelledby="mz-stages" className="mt-section">
          <div className={sectionHead}>
            <SectionHeading label="Як ми працюємо" id="mz-stages" title="Етапи монтажу" />
            <p className="max-w-[26em] text-muted">Прозорий процес: ви знаєте, що відбувається на кожному кроці.</p>
          </div>
          {/* gap-px на фоні лінії малює розділювачі за будь-якої кількості колонок */}
          <ol className="grid gap-px overflow-hidden rounded-card border border-line bg-line-solid sm:grid-cols-2 lg:grid-cols-5">
            {stages.map((s, i) => (
              <li key={s.title} className="bg-panel px-6 pt-6.5 pb-7.5 sm:last:col-span-2 lg:last:col-span-1">
                <span aria-hidden="true" className="text-[40px] leading-none font-extralight tracking-[-0.03em] text-accent">
                  {i + 1}
                </span>
                <h3 className="mt-5 mb-2 text-[19px] lg:mt-11">{s.title}</h3>
                <p className="text-[15px] leading-normal text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ПЕРЕВАГИ */}
        <section aria-labelledby="mz-adv" className="mt-section grid overflow-hidden rounded-block border border-line lg:grid-cols-[1.16fr_1fr]">
          <div className="relative aspect-5/4 lg:aspect-auto lg:min-h-115">
            <Image src="/images/scenes/stone.jpg" alt="Камін з дровником у вітальні" fill sizes="(min-width:1024px) 54vw, 100vw" className="object-cover" />
          </div>
          <div className="min-w-0 bg-cream p-[clamp(26px,3.4vw,54px)] text-ink">
            <SectionHeading label="Чому FireHome" id="mz-adv" title="Монтаж, якому можна довірити свій дім" className="mb-6.5" />
            <ul>
              {advantages.map((a) => (
                <li key={a.title} className="border-t border-cream-line py-4">
                  <h3 className="text-lg font-semibold tracking-normal">{a.title}</h3>
                  <p className="mt-1 text-[15.5px] text-ink-soft">{a.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ГАЛЕРЕЯ */}
        <section aria-labelledby="mz-gallery" className="mt-section">
          <div className={sectionHead}>
            <SectionHeading label="Галерея" id="mz-gallery" title="Каміни в інтер’єрі" />
            {works.illustrative && (
              <p className="max-w-[26em] text-muted">Фото ілюстративні — тут з’являться реалізовані об’єкти FireHome</p>
            )}
          </div>
          <PhotoGallery photos={works.items} layout="mosaic" />
        </section>

        {/* FAQ */}
        <section aria-labelledby="mz-faq" className="mt-section grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-10">
          <div>
            <SectionHeading label="FAQ" id="mz-faq" title="Часті питання" />
            <p className="mt-3.5 text-muted">Не знайшли відповідь? Зателефонуйте — розповімо детально.</p>
            <a href={site.phoneHref} className="inline-flex min-h-11 items-center text-[15.5px] font-semibold transition-colors hover:text-accent">
              {site.phone}
            </a>
          </div>
          <Faq />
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

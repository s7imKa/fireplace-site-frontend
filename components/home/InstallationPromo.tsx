import Image from "next/image";
import { site } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { InstallSteps } from "@/components/home/InstallSteps";
import { Embers } from "@/components/ui/Embers";
import { SectionHeading } from "@/components/ui/Primitives";

// TODO: замініть плейсхолдери на підтверджені дані компанії.
// Доки вони не підтверджені, цифри та рейтинг видно лише в `next dev`, у production-збірку не потрапляють.
const showPlaceholders = process.env.NODE_ENV === "development";
const stats = [
  { value: "300+", label: "встановлених камінів" },
  { value: "10", label: "років досвіду" },
];
const rating = { score: "4.9", reviews: "120 відгуків" };


export function InstallationPromo() {
  const { warranty, serviceArea, callbackTime } = site.facts;
  return (
    <section aria-labelledby="install-title" className="relative isolate overflow-hidden bg-graphite text-white">
      <div className="relative lg:min-h-136">
        {/* Фото: на мобільних над текстом, на desktop — права половина */}
        <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
          <Image
            src="/images/montage-master-stove.jpg"
            alt="Майстер розпалює піч після встановлення"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="-scale-x-100 object-cover object-[25%_0%] brightness-110 lg:object-[60%_0%] xl:object-[40%_0%]"
          />
          <div className="absolute -inset-px bg-linear-to-t from-graphite via-graphite/10 to-transparent lg:bg-[linear-gradient(to_right,var(--color-graphite)_0%,color-mix(in_srgb,var(--color-graphite)_95%,transparent)_8%,color-mix(in_srgb,var(--color-graphite)_82%,transparent)_18%,color-mix(in_srgb,var(--color-graphite)_62%,transparent)_30%,color-mix(in_srgb,var(--color-graphite)_40%,transparent)_43%,color-mix(in_srgb,var(--color-graphite)_20%,transparent)_56%,color-mix(in_srgb,var(--color-graphite)_7%,transparent)_70%,transparent_85%)]" />

          {/* Легке затемнення знизу: плавний перехід у смугу етапів */}
          <div className="absolute -inset-px hidden bg-linear-to-t from-graphite/85 via-graphite/25 via-18% to-transparent to-40% lg:block" />

          {/* Густіше в нижньому лівому куті */}
          <div className="absolute -inset-px hidden bg-[radial-gradient(90%_60%_at_0%_100%,var(--color-graphite)_0%,color-mix(in_srgb,var(--color-graphite)_80%,transparent)_30%,color-mix(in_srgb,var(--color-graphite)_35%,transparent)_65%,transparent_100%)] lg:block" />

        </div>

        <Embers />

        <div className="relative container-x pt-2 pb-10 lg:py-14">
          <div className="lg:w-[64%]">
            <SectionHeading
              dark
              size="lg"
              id="install-title"
              eyebrow={serviceArea ? `Монтаж під ключ · ${serviceArea}` : "Монтаж під ключ"}
              title={
                <>
                  Монтаж каміна та димоходу{"\u00a0"}—{" "}
                  <span className="text-accent">{warranty ? "безпечно і з гарантією" : "безпечно і професійно"}</span>
                </>
              }
              className="max-w-3xl"
            />
            {/* Одна теза — одне місце: замір і розпал описані в етапах нижче, гарантія — на плашці біля кнопки */}
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base">
              Розрахуємо димохід і встановимо за ДБН та нормами пожежної безпеки.
            </p>

            {showPlaceholders && (
              <p className="mt-5 text-sm text-text-secondary-dark">
                {stats.map((s, i) => (
                  <span key={s.label}>
                    {i > 0 && " · "}
                    <strong className="font-semibold text-white">{s.value}</strong> {s.label}
                  </span>
                ))}
              </p>
            )}

            <div className="mt-7 flex flex-col gap-5">
              <div className="flex flex-col items-center gap-2.5 sm:items-start">
                {/* Кнопка і плашка гарантії поруч: гарантія підкріплює рішення залишити заявку */}
                <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:items-stretch">
                  <ButtonLink
                    href="/montazh#order"
                    size="lg"
                    arrow
                    className="h-auto! min-h-12 w-full py-3 text-center whitespace-normal! sm:w-auto"
                  >
                    Отримати безкоштовний замір
                  </ButtonLink>
                  {warranty && (
                    <div className="flex items-center gap-3 rounded-md border border-white/15 bg-white/5 px-4 py-2">
                      <Icon name="shield" size={24} className="shrink-0 text-accent" />
                      <p>
                        <span className="block font-display text-sm font-semibold">Гарантія {warranty}</span>
                        {showPlaceholders && (
                          <span className="block text-[13px] text-white/80">
                            <span aria-hidden="true">★ </span>
                            <span className="sr-only">Рейтинг </span>
                            {rating.score} · {rating.reviews}
                          </span>
                        )}
                      </p>
                    </div>
                  )}
                </div>
                {callbackTime && (
                  <p className="text-[13px] text-text-secondary-dark">Передзвонимо протягом {callbackTime}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                {/* TODO: номер — плейсхолдер */}
                <a
                  href={site.phoneHref}
                  className="mr-2 inline-flex min-h-11 items-center font-display font-semibold whitespace-nowrap transition-colors hover:text-accent"
                >
                  {site.phone}
                </a>
                {site.messengers.map((m) => (
                  <a
                    key={m.label}
                    href={m.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Написати в ${m.label}`}
                    className="grid size-11 place-items-center rounded-md border border-white/20 transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon name={m.icon} size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Етапи: той самий контейнер, що й текст */}
      <div className="relative border-t border-white/10">
        <InstallSteps />
      </div>
    </section>
  );
}

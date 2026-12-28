import Image from "next/image";
import { site } from "@/lib/site";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { InstallSteps } from "@/components/home/InstallSteps";
import { Embers } from "@/components/ui/Embers";
import { SectionHeading } from "@/components/ui/Primitives";

export function InstallationPromo() {
  const { warranty, serviceArea, callbackTime } = site.facts;
  return (
    <section
      aria-labelledby="install-title"
      className="mt-section grid overflow-hidden rounded-block border border-line lg:grid-cols-[1.1fr_1fr]"
    >
      <div data-theme="dark" className="relative aspect-5/4 overflow-hidden lg:aspect-auto lg:min-h-115">
        <Image
          src="/images/scenes/fire-hands.jpg"
          alt="Майстер кладе дрова в піч під час першого розпалу"
          fill
          sizes="(min-width:1024px) 52vw, 100vw"
          className="object-cover object-[72%_50%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-coal/85 to-transparent to-55%" />
        <Embers />
        {warranty && (
          <p className="absolute bottom-[calc(var(--spacing-panel)*0.8)] left-panel flex items-baseline gap-3.5 text-white">
            <span className="text-[length:clamp(2.125rem,3.8vw,3.625rem)] leading-none font-extralight tracking-[-0.03em]">{warranty}</span>{" "}
            Гарантія
          </p>
        )}
      </div>

      <div className="flex min-w-0 flex-col bg-cream p-panel text-ink">
        <SectionHeading
          id="install-title"
          label={serviceArea ? `Монтаж під ключ · ${serviceArea}` : "Монтаж під ключ"}
          title={`Монтаж каміна та димоходу — ${warranty ? "безпечно і з гарантією" : "безпечно і професійно"}`}
        />
        <p className="mt-4 max-w-[36em] text-ink-soft">Розрахуємо димохід і встановимо за ДБН та нормами пожежної безпеки.</p>
        <InstallSteps />
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <ButtonLink href="/montazh#order" variant="dark">
            Отримати безкоштовний замір
          </ButtonLink>
          <a href={site.phoneHref} className={buttonClass({ variant: "outlineDark" })}>
            {site.phone}
          </a>
        </div>
        {callbackTime && <p className="mt-3 text-sm text-ink-soft">Передзвонимо протягом {callbackTime}</p>}
      </div>
    </section>
  );
}

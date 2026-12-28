import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { InViewGroup, RevealCard, RevealMask, RevealText } from "@/components/ui/ScrollReveal";

const { warranty } = site.facts;

const benefits: { icon: IconName; title: string; text: string; id?: string }[] = [
  { icon: "search", title: "Допомога у виборі", text: "Підберемо модель під ваш простір і бюджет." },
  { icon: "truck", title: "Доставка", text: "Привеземо обладнання по всій Україні.", id: "delivery" },
  {
    icon: "wrench",
    title: "Монтаж під ключ",
    text: warranty ? `Встановимо з гарантією ${warranty}.` : "Від заміру до першого розпалу.",
  },
];

/** «Про нас». Перша секція після Hero: наїжджає на нього «шторкою», тому має власний фон і z-index. */
export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="relative z-10 rounded-t-block bg-night pt-section">
      <div className="wrap grid gap-grid lg:grid-cols-[1fr_1.3fr]">
        <div className="flex min-w-0 flex-col justify-between gap-8.5">
          <InViewGroup>
            <RevealMask>
              <span className="section-label">Про нас</span>
              <h2 id="intro-title" className="mt-4.5 max-w-[13em] pb-1 text-[length:clamp(1.75rem,2.9vw,2.75rem)] leading-[1.18]">
                Підбираємо вогонь, який стає частиною вашого дому.
              </h2>
            </RevealMask>
          </InViewGroup>

          <div className="rounded-card bg-cream p-[clamp(22px,2.3vw,36px)] text-ink">
            <h3 className="text-[length:clamp(1.3125rem,1.7vw,1.625rem)]">Від заміру до першого розпалу</h3>
            <InViewGroup as="ul" className="mt-6.5 mb-4.5 grid gap-5 sm:grid-cols-3">
              {benefits.map((b) => (
                <RevealCard key={b.title} className="grid grid-cols-[28px_1fr] gap-x-3.5 sm:block">
                  <Icon name={b.icon} size={28} strokeWidth={1.2} className="row-span-2" />
                  <h4 id={b.id} className="mt-[3px] mb-1.5 text-[15.5px] leading-[1.3] font-medium sm:mt-3.5">
                    {b.title}
                  </h4>
                  <p className="text-[14.5px] leading-normal text-ink-soft">{b.text}</p>
                </RevealCard>
              ))}
            </InViewGroup>
            <InViewGroup>
              <RevealText>
                <ArrowLink href="/#contacts">Безкоштовна консультація</ArrowLink>
              </RevealText>
            </InViewGroup>
          </div>
        </div>

        <div className="relative aspect-5/4 overflow-hidden rounded-block border border-line lg:aspect-auto lg:min-h-[clamp(420px,40vw,600px)]">
          <Image
            src="/images/scenes/stove-lounge.jpg"
            alt="Піч із панорамним склом у темній вітальні"
            fill
            sizes="(min-width:1024px) 56vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

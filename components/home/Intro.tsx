import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowLink } from "@/components/ui/Button";
import { BurntEdge } from "@/components/ui/BurntEdge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ParallaxPhoto, RevealHeading } from "@/components/ui/ScrollReveal";

const { warranty } = site.facts;

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "search", title: "Допомога у виборі", text: "Підберемо модель під ваш простір і бюджет." },
  { icon: "truck", title: "Доставка", text: "Привеземо обладнання по всій Україні." },
  {
    icon: "wrench",
    title: "Монтаж під ключ",
    text: warranty ? `Встановимо з гарантією ${warranty}.` : "Від заміру до першого розпалу.",
  },
];

/** «Про нас». Перша секція після Hero: наїжджає на нього «шторкою», тому має власний фон і z-index. */
export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="relative z-10 bg-night pt-section">
      <BurntEdge />
      <div className="wrap grid gap-grid lg:grid-cols-[1fr_1.3fr]">
        <div className="flex min-w-0 flex-col justify-between gap-8.5">
          <RevealHeading>
            <span className="section-label">Про нас</span>
            <h2 id="intro-title" className="mt-4.5 max-w-[13em] pb-1 text-[length:clamp(1.75rem,2.9vw,2.75rem)] leading-[1.18]">
              Підбираємо вогонь, який стає частиною вашого дому.
            </h2>
          </RevealHeading>

          <div className="rounded-card border border-line bg-panel p-[clamp(22px,2.3vw,36px)]">
            <h3 className="font-display font-normal text-[length:clamp(1.3125rem,1.7vw,1.625rem)]">Від заміру до першого розпалу</h3>
            <ul className="mt-6.5 mb-4.5 grid gap-5 sm:grid-cols-3">
              {benefits.map((b) => (
                <li key={b.title} className="grid grid-cols-[28px_1fr] gap-x-3.5 sm:block">
                  <Icon name={b.icon} size={28} strokeWidth={1.2} className="row-span-2 text-accent" />
                  <h4 className="mt-[3px] mb-1.5 text-[15px] leading-[1.3] font-medium sm:mt-3.5">{b.title}</h4>
                  <p className="text-[15px] leading-normal text-muted">{b.text}</p>
                </li>
              ))}
            </ul>
            <ArrowLink href="/#contacts">Безкоштовна консультація</ArrowLink>
          </div>
        </div>

        <div className="relative aspect-5/4 overflow-hidden rounded-block border border-line lg:aspect-auto lg:min-h-[clamp(420px,40vw,600px)]">
          <ParallaxPhoto>
            <Image
              src="/images/scenes/stove-lounge.jpg"
              alt="Піч із панорамним склом у темній вітальні"
              fill
              sizes="(min-width:1024px) 56vw, 100vw"
              className="object-cover"
            />
          </ParallaxPhoto>
        </div>
      </div>
    </section>
  );
}

import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Categories } from "@/components/home/Categories";
import { PopularProducts } from "@/components/home/PopularProducts";
import { InstallationPromo } from "@/components/home/InstallationPromo";
import { Delivery } from "@/components/home/Delivery";
import { InteriorSolutions } from "@/components/home/InteriorSolutions";
import { Reviews } from "@/components/home/Reviews";
import { Contacts } from "@/components/home/Contacts";
import type { Review } from "@/lib/data/content";

export function HomePage({ reviews }: { reviews: Review[] }) {
  return (
    <>
      {/* Hero прокручується повільніше (паралакс), Intro наїжджає на нього «шторкою».
          overflow-clip не дає зсунутому Hero вийти за межі обгортки */}
      <div className="relative overflow-clip">
        <Hero />
        <Intro />
      </div>
      <div className="wrap">
        <Categories />
        <PopularProducts />
        <InstallationPromo />
        <Delivery />
      </div>
      {/* Стрічка інтер’єрів — на всю ширину екрана, тому поза wrap */}
      <InteriorSolutions />
      <div className="wrap">
        <Reviews reviews={reviews} />
        <Contacts />
      </div>
    </>
  );
}

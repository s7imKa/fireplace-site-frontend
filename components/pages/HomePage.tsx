import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { PopularProducts } from "@/components/home/PopularProducts";
import { InstallationPromo } from "@/components/home/InstallationPromo";
import { InteriorSolutions } from "@/components/home/InteriorSolutions";
import { Reviews } from "@/components/home/Reviews";
import { Contacts } from "@/components/home/Contacts";

export function HomePage() {
  return (
    <>
      {/* Hero закріплений усередині цієї обгортки, Categories наїжджає на нього «шторкою» */}
      <div className="relative">
        <Hero />
        <Categories />
      </div>
      <PopularProducts />
      <InstallationPromo />
      <InteriorSolutions />
      <Reviews />
      <Contacts />
    </>
  );
}

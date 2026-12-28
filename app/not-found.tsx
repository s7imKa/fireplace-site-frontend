import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="wrap pt-40 pb-12 text-center">
      <p className="text-accent">404</p>
      <h1 className="mt-3 text-h2-lg">Сторінку не знайдено</h1>
      <p className="mt-3 text-muted">Можливо, її перемістили. Почніть з каталогу.</p>
      <ButtonLink href="/catalog" className="mt-8" arrow>
        До каталогу
      </ButtonLink>
    </section>
  );
}

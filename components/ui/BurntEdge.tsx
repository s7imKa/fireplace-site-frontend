import Image from "next/image";

/**
 * Верхній край секції, що наїжджає на Hero: обвуглений, із жаром по кромці, ніби секція пропалює фото.
 * Темне полотно — справжній колір секції, вирізаний маскою, тому стику між краєм і секцією немає.
 * Картинка поверх додає лише світло: жар, попіл і відблиск на фото.
 * Секція має бути relative зі своїм z-index, з фоном bg-night і без заокруглення зверху.
 * Маска й картинка — одна плитка 2880×320, безшовна по горизонталі. Пара до вугілля над футером (EmberEdge).
 */
export function BurntEdge() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-12 -z-10 h-24 overflow-hidden sm:-top-16 sm:h-32">
      <div className="absolute inset-0 bg-night mask-[url(/images/burnt-edge-mask.webp)] mask-size-[auto_100%] mask-repeat-x" />
      <div className="absolute inset-0 flex">
        {[0, 1, 2, 3].map((i) => (
          <Image
            key={i}
            src="/images/burnt-edge.webp"
            alt=""
            width={2880}
            height={320}
            loading="eager"
            sizes="1152px"
            className="h-full w-auto max-w-none shrink-0"
          />
        ))}
      </div>
    </div>
  );
}

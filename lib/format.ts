export const formatPrice = (value: number) =>
  `${new Intl.NumberFormat("uk-UA").format(value).replace(/ /g, " ")} грн`;

export const cn = (...cls: (string | false | null | undefined)[]) => cls.filter(Boolean).join(" ");

const ukPlural = new Intl.PluralRules("uk-UA");

/** Українська форма слова за числом: plural(5, ["відгук", "відгуки", "відгуків"]) → "відгуків" */
export const plural = (n: number, [one, few, many]: [string, string, string]) => {
  const rule = ukPlural.select(n);
  return rule === "one" ? one : rule === "few" ? few : many;
};

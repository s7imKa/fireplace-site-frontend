import { site } from "@/lib/site";
import { RequestPanel } from "@/components/forms/RequestPanel";
import { buttonClass } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";

const rows: { icon: IconName; label: string; value: string; href: string }[] = [
  { icon: "phone", label: site.hours, value: site.phone, href: site.phoneHref },
  { icon: "mail", label: "Електронна пошта", value: site.email, href: `mailto:${site.email}` },
  { icon: "pin", label: "Адреса", value: site.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}` },
];

export function Contacts() {
  return (
    <RequestPanel
      id="contacts"
      label="Контакти"
      title="Зв’яжіться з нами — ми допоможемо обрати"
      text="Розкажіть про приміщення та ваші побажання — порадимо обладнання і зорієнтуємо щодо монтажу."
      formTitle="Замовити дзвінок"
      formText="Залиште ім’я та телефон — ми зателефонуємо й допоможемо з вибором."
      submitLabel="Передзвоніть мені"
    >
      <ul className="mt-8.5">
        {rows.map((r) => (
          <li key={r.value} className="relative grid grid-cols-[28px_1fr] gap-3.5 border-t border-cream-line py-4">
            <Icon name={r.icon} size={22} className="mt-[3px]" />
            <div>
              <a
                href={r.href}
                className="text-lg font-semibold after:absolute after:inset-0 underline-offset-4 hover:underline"
                {...(r.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {r.value}
              </a>
              <span className="block text-[15px] text-ink-soft">{r.label}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-1.5 flex gap-2.5">
        {site.messengers.map((m) => (
          <a key={m.label} href={m.href} target="_blank" rel="noreferrer" className={buttonClass({ variant: "outlineDark", size: "sm" })}>
            {m.label}
          </a>
        ))}
      </div>
    </RequestPanel>
  );
}

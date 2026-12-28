import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/Primitives";
import { RiseBlock } from "@/components/ui/ScrollReveal";
import { CallbackForm } from "./CallbackForm";

/** Кремовий блок із вкладеною формою: контакти на головній і заявка на монтаж */
export function RequestPanel({
  id,
  label,
  title,
  text,
  children,
  formTitle,
  formText,
  submitLabel,
}: {
  id: string;
  label: string;
  title: string;
  text: string;
  children: ReactNode;
  formTitle: string;
  formText?: string;
  submitLabel: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-section">
      <RiseBlock className="grid rounded-block bg-cream text-ink lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0 px-6 py-7 lg:p-[clamp(26px,4vw,64px)]">
          <SectionHeading large label={label} title={title} id={`${id}-title`} />
          <p className="mt-4.5 max-w-[34em] text-ink-soft">{text}</p>
          {children}
        </div>
        {/* Внутрішній радіус = зовнішній − відступ, щоб кути були паралельні */}
        <div className="m-4 flex min-w-0 flex-col justify-center rounded-[calc(var(--radius-block)-16px)] bg-panel px-5.5 py-7 text-snow lg:p-[clamp(26px,4vw,64px)]">
          <h3 className="font-display font-normal text-[length:clamp(1.4375rem,2vw,1.875rem)]">{formTitle}</h3>
          {formText && <p className="mt-2.5 text-muted">{formText}</p>}
          <div className="mt-6">
            <CallbackForm submitLabel={submitLabel} />
          </div>
        </div>
      </RiseBlock>
    </section>
  );
}

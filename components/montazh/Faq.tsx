"use client";

import { useState } from "react";
import { cn } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import { faqItems } from "@/lib/data/content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-line border-y border-line">
      {faqItems.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-5 py-5.5 text-left text-[17px] leading-[1.3] font-medium tracking-normal transition-colors hover:text-accent sm:text-[19px]"
              >
                {item.q}
                <Icon name="plus" size={20} className={cn("shrink-0 transition-transform duration-300", isOpen && "rotate-45")} />
              </button>
            </h3>
            <div
              id={`faq-${i}`}
              className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className={cn("overflow-hidden transition-[visibility] duration-300", !isOpen && "invisible")}>
                <p className="max-w-[44em] pr-10 pb-6 text-muted">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

import { useState } from "react";
import { FAQS } from "../data/landingContent";
import { ChevronDownIcon } from "./icons";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0B1120] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-wider text-emerald-400 uppercase">
            Dudas frecuentes
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Todo lo que necesitas saber antes de abrir la pizarra en tu próximo entrenamiento.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `${item.id}-btn`;
            const panelId = `${item.id}-panel`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A]"
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[52px] w-full touch-manipulation items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-white transition-colors hover:bg-slate-800/50 sm:px-6"
                  >
                    <span>{item.question}</span>
                    <ChevronDownIcon
                      className={`h-5 w-5 shrink-0 text-emerald-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-slate-800/80 px-5 py-4 text-sm leading-relaxed text-slate-300 sm:px-6 sm:text-base"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

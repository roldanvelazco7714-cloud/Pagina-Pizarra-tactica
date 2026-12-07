import { BENEFITS } from "../data/landingContent";
import { BenefitIcon } from "./icons";

export function BenefitsSection() {
  return (
    <section
      id="funciones"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0B1120] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wider text-emerald-400 uppercase">
            Diseñada para cuerpos técnicos reales
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Todo lo que necesitas para preparar entrenamientos y partidos
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Seis herramientas integradas para ahorrar tiempo de planificación y explicar cada jugada
            con claridad total.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => (
            <article
              key={benefit.id}
              className="flex flex-col rounded-2xl border border-slate-800 bg-[#0F172A] p-6 transition-colors hover:border-emerald-500/40"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <BenefitIcon icon={benefit.icon} className="h-6 w-6" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-white">{benefit.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

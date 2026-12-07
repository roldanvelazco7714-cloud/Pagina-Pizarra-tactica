import { STEPS } from "../data/landingContent";

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0D1526] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wider text-emerald-400 uppercase">
            Flujo en 3 pasos
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            De la idea en tu cabeza a la charla táctica en minutos
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Sin menús complejos ni curvas de aprendizaje largas: entra, diseña y comparte.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="relative flex flex-col rounded-2xl border border-slate-800 bg-[#0F172A] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-base font-extrabold text-[#031510]">
                  {step.number}
                </span>
                <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Paso {Number(step.number)}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-white sm:text-xl">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

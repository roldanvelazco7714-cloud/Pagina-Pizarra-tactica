import { useState } from "react";
import { SITE_CONFIG } from "../config/site";
import { FREE_PLAN, PRO_PLAN } from "../data/landingContent";
import type { BillingCycle } from "../types/landing";
import { ArrowUpRightIcon, CheckIcon, MailIcon } from "./icons";

export function AccessSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("annual");
  const [showReserveNotice, setShowReserveNotice] = useState(false);

  const isAnnual = billingCycle === "annual";
  const proPrice = isAnnual ? PRO_PLAN.annualPrice : PRO_PLAN.monthlyPrice;
  const proPriceDetail = isAnnual ? PRO_PLAN.annualDetail : PRO_PLAN.monthlyDetail;

  const rawCheckoutUrl = isAnnual
    ? SITE_CONFIG.proCheckoutUrlAnnual
    : SITE_CONFIG.proCheckoutUrlMonthly;
  const activeCheckoutUrl = rawCheckoutUrl.trim();
  const hasActiveCheckout =
    SITE_CONFIG.hasCheckoutLinks && activeCheckoutUrl.length > 0;

  const handleSelectBilling = (cycle: BillingCycle) => {
    setBillingCycle(cycle);
    setShowReserveNotice(false);
  };

  return (
    <section
      id="planes"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0B1120] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wider text-emerald-400 uppercase">
            Planes y acceso
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Empezá gratis y pasate a Pro cuando tu equipo lo necesite
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Creá tu cuenta gratuita en segundos sin tarjeta o desbloqueá exportaciones, IA y
            planteles sin límites.
          </p>

          {/* Selector de facturación Mensual / Anual */}
          <div className="mt-8 flex justify-center">
            <div
              role="tablist"
              aria-label="Seleccionar ciclo de facturación del Plan Pro"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-800 bg-[#0F172A] p-1.5"
            >
              <button
                type="button"
                role="tab"
                id="billing-tab-monthly"
                aria-selected={!isAnnual}
                onClick={() => handleSelectBilling("monthly")}
                className={`inline-flex min-h-[44px] touch-manipulation items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  !isAnnual
                    ? "bg-emerald-500 text-[#031510] shadow-sm"
                    : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                Mensual
              </button>

              <button
                type="button"
                role="tab"
                id="billing-tab-annual"
                aria-selected={isAnnual}
                onClick={() => handleSelectBilling("annual")}
                className={`inline-flex min-h-[44px] touch-manipulation items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  isAnnual
                    ? "bg-emerald-500 text-[#031510] shadow-sm"
                    : "text-slate-200 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                <span>Anual</span>
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                    isAnnual
                      ? "bg-[#031510]/15 text-[#031510]"
                      : "bg-emerald-500/15 text-emerald-300"
                  }`}
                >
                  Ahorrá +2 meses
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Comparativa de 2 tarjetas */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* A. Plan Gratis */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-6 sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-white">{FREE_PLAN.name}</h3>
                  <p className="mt-1 text-sm text-slate-300">{FREE_PLAN.subtitle}</p>
                </div>
                <span className="shrink-0 rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200">
                  {FREE_PLAN.badge}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-white">
                  {FREE_PLAN.price}
                </span>
                <span className="text-sm font-medium text-slate-300">
                  {FREE_PLAN.priceDetail}
                </span>
              </div>

              <p className="mt-3 min-h-[28px] text-sm text-emerald-300">
                {FREE_PLAN.registrationNote}
              </p>

              <ul className="mt-6 space-y-3 border-t border-slate-800 pt-6">
                {FREE_PLAN.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={FREE_PLAN.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full touch-manipulation items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-base font-semibold text-white transition-colors hover:border-emerald-500/60 hover:bg-slate-800"
              >
                <span>{FREE_PLAN.ctaLabel}</span>
                <ArrowUpRightIcon className="h-5 w-5" />
              </a>
            </div>
          </article>

          {/* B. Plan Pro */}
          <article className="flex flex-col justify-between rounded-2xl border border-emerald-500/70 bg-[#0F172A] p-6 shadow-xl shadow-emerald-950/30 sm:p-8">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold text-white">{PRO_PLAN.name}</h3>
                  <p className="mt-1 text-sm text-slate-300">{PRO_PLAN.subtitle}</p>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-500/50 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  {PRO_PLAN.badge}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-white">
                  {proPrice}
                </span>
                <span className="text-sm font-medium text-slate-300">
                  {proPriceDetail}
                </span>
              </div>

              <div className="mt-3 min-h-[28px]">
                {isAnnual ? (
                  <span className="inline-flex items-center rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                    {PRO_PLAN.annualSavingsBadge}
                  </span>
                ) : (
                  <p className="py-0.5 text-sm text-slate-300">
                    {PRO_PLAN.monthlyNote}
                  </p>
                )}
              </div>

              <ul className="mt-6 space-y-3 border-t border-slate-800 pt-6">
                {PRO_PLAN.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              {hasActiveCheckout ? (
                <a
                  href={activeCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full touch-manipulation items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-base font-semibold text-[#031510] transition-colors hover:bg-emerald-400"
                >
                  <span>{PRO_PLAN.ctaLabel}</span>
                  <ArrowUpRightIcon className="h-5 w-5" />
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setShowReserveNotice(true)}
                    className="inline-flex min-h-[44px] w-full touch-manipulation items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-base font-semibold text-[#031510] transition-colors hover:bg-emerald-400"
                  >
                    <span>{PRO_PLAN.ctaLabel}</span>
                    <ArrowUpRightIcon className="h-5 w-5" />
                  </button>

                  {showReserveNotice && (
                    <div
                      role="status"
                      className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-slate-200"
                    >
                      <p className="font-semibold text-emerald-300">
                        Checkout seguro habilitándose muy pronto
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        Mientras activamos el enlace de pago{" "}
                        {isAnnual ? "anual (USD 49/año)" : "mensual (USD 6,99/mes)"}, podés
                        reservar tu precio fundador sin compromiso dejándonos tu correo en
                        sugerencias.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href="#feedback"
                          className="inline-flex min-h-[44px] touch-manipulation items-center justify-center rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-[#031510] transition-colors hover:bg-emerald-400"
                        >
                          Reservar precio fundador
                        </a>
                        <a
                          href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                            `Reserva Plan Pro (${isAnnual ? "Anual USD 49" : "Mensual USD 6,99"})`,
                          )}`}
                          className="inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-white"
                        >
                          <MailIcon className="h-4 w-4 text-emerald-400" />
                          <span>Escribir por email</span>
                        </a>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

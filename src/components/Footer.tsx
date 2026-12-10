import { useCallback, useRef, useState } from "react";
import { SITE_CONFIG } from "../config/site";
import { LEGAL_DOCUMENTS } from "../data/legalDocuments";
import type { LegalDocumentId } from "../types/landing";
import { ArrowUpRightIcon, BrandLogoIcon, MailIcon } from "./icons";
import { LegalModal } from "./LegalModal";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocumentId | null>(
    null,
  );
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenLegalDoc = (
    docId: LegalDocumentId,
    trigger: HTMLButtonElement,
  ) => {
    lastTriggerRef.current = trigger;
    setActiveLegalDoc(docId);
  };

  const handleCloseLegalModal = useCallback(() => {
    setActiveLegalDoc(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  return (
    <footer className="overflow-x-clip bg-[#080D19] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-800/80 pb-8 md:flex-row md:items-center">
          <div>
            <a
              href="#inicio"
              className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-bold text-white"
            >
              <BrandLogoIcon className="h-8 w-8" />
              <span>{SITE_CONFIG.name}</span>
            </a>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              Pizarra táctica 2D y 3D con Asistente Metodológico IA para entrenadores de Fútbol 11,
              Fútbol 9 y fútbol formativo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-flex min-h-[44px] touch-manipulation items-center gap-2 rounded-xl border border-slate-800 bg-[#0F172A] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-white"
            >
              <MailIcon className="h-4 w-4 text-emerald-400" />
              <span>{SITE_CONFIG.contactEmail}</span>
            </a>

            <a
              href={SITE_CONFIG.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] touch-manipulation items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-[#031510] transition-colors hover:bg-emerald-400"
            >
              <span>Abrir Pizarra Gratis</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Fila de enlaces legales y Botón de Arrepentimiento (Res. SCI N.º 424/2020) */}
        <nav
          aria-label="Documentación legal y derechos del consumidor"
          className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-slate-800/80 py-5"
        >
          {LEGAL_DOCUMENTS.map((doc) => {
            const isArrepentimiento = doc.id === "arrepentimiento";
            return (
              <button
                key={doc.id}
                type="button"
                onClick={(event) =>
                  handleOpenLegalDoc(doc.id, event.currentTarget)
                }
                className={
                  isArrepentimiento
                    ? "inline-flex min-h-[44px] touch-manipulation items-center rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    : "inline-flex min-h-[44px] touch-manipulation items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                }
              >
                {doc.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {currentYear} {SITE_CONFIG.name}. Todos los derechos reservados.</p>
          <nav aria-label="Enlaces de navegación del pie de página" className="flex flex-wrap gap-4">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-slate-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <LegalModal
        activeDocId={activeLegalDoc}
        onSelectDoc={setActiveLegalDoc}
        onClose={handleCloseLegalModal}
      />
    </footer>
  );
}

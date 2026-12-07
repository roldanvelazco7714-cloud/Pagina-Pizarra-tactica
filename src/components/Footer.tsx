import { SITE_CONFIG } from "../config/site";
import { ArrowUpRightIcon, BrandLogoIcon, MailIcon } from "./icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080D19] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-800/80 pb-8 md:flex-row md:items-center">
          <div>
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 text-base font-bold text-white"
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

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {currentYear} {SITE_CONFIG.name}. Todos los derechos reservados.</p>
          <nav aria-label="Enlaces legales y de pie de página" className="flex flex-wrap gap-4">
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
    </footer>
  );
}

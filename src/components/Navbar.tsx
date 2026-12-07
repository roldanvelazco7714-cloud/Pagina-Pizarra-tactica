import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../config/site";
import { ArrowUpRightIcon, BrandLogoIcon, CloseIcon, MenuIcon } from "./icons";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#031510]"
      >
        Saltar al contenido principal
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B1120]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 text-base font-bold tracking-tight text-white transition-colors hover:text-emerald-300"
          >
            <BrandLogoIcon className="h-9 w-9 shrink-0" />
            <span>{SITE_CONFIG.name}</span>
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE_CONFIG.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] touch-manipulation items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#031510] shadow-sm transition-colors hover:bg-emerald-400 sm:inline-flex"
            >
              <span>Abrir Pizarra Gratis</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-slate-600 hover:text-white lg:hidden"
            >
              {mobileMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Navegación móvil"
            className="border-t border-slate-800 bg-[#0B1120] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {SITE_CONFIG.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] touch-manipulation items-center rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 transition-colors hover:bg-slate-800/80 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SITE_CONFIG.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-[48px] touch-manipulation items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-base font-semibold text-[#031510] transition-colors hover:bg-emerald-400"
              >
                <span>Abrir Pizarra Gratis</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

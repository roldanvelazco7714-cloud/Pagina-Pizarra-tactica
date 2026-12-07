import type { NavLink } from "../types/landing";

export const SITE_CONFIG = {
  name: "Pizarra Táctica IA",
  appUrl: "https://pizarra-t-ctica-ia.vercel.app",
  contactEmail: "pizarratacticaia@gmail.com",
  heroImagePath: "/images/hero-pizarra.webp",
  heroImageWidth: 1200,
  heroImageHeight: 750,
  /**
   * Cambia a `true` cuando subas la captura real en `public/images/hero-pizarra.webp`.
   * Mientras esté en `false`, se renderiza el mockup SVG táctico integrado (sin errores 404).
   */
  hasHeroCapture: false,
  /**
   * Cambia a `true` cuando subas los videos y posters reales en `public/media/`.
   * Mientras esté en `false`, se muestra el estado elegante "Video demo próximamente" (sin errores 404).
   */
  hasDemoVideos: false,
  /**
   * Cambia a `true` cuando subas las 4 capturas .webp reales en `public/media/`.
   * Mientras esté en `false`, la galería muestra previews vectoriales nítidas con lightbox funcional.
   */
  hasDemoCaptures: false,
  /**
   * Cambia a `true` cuando agregues los links de checkout externo seguro de Plan Pro.
   * Mientras esté en `false` o vacíos, "Pasarme a Plan Pro" muestra un aviso para reservar precio fundador sin romper enlaces.
   */
  hasCheckoutLinks: false,
  proCheckoutUrlMonthly: "",
  proCheckoutUrlAnnual: "",
  navLinks: [
    { label: "Demo", href: "#demo" },
    { label: "Funciones", href: "#funciones" },
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Planes", href: "#planes" },
    { label: "Sugerencias", href: "#feedback" },
    { label: "Preguntas frecuentes", href: "#faq" },
  ] satisfies readonly NavLink[],
} as const;

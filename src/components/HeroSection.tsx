import { SITE_CONFIG } from "../config/site";
import { ArrowUpRightIcon, CheckIcon } from "./icons";

function HeroBoardMockup() {
  return (
    <svg
      viewBox="0 0 1200 750"
      role="img"
      aria-label="Vista previa interactiva de Pizarra Táctica IA con vista 2D/3D, Asistente Metodológico y controles de animación"
      className="h-full w-full select-none bg-[#0B1120]"
    >
      <defs>
        <linearGradient id="pitchGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D3B2A" />
          <stop offset="100%" stopColor="#09291D" />
        </linearGradient>
        <linearGradient id="panelGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#131E35" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Fondo de interfaz */}
      <rect width="1200" height="750" fill="#0B1120" />

      {/* Barra superior de la app */}
      <rect x="0" y="0" width="1200" height="62" fill="#0F172A" />
      <line x1="0" y1="62" x2="1200" y2="62" stroke="#1E293B" strokeWidth="2" />
      <circle cx="38" cy="31" r="10" fill="#10B981" />
      <text x="60" y="37" fill="#F8FAFC" fontSize="20" fontWeight="700" fontFamily="system-ui, sans-serif">
        Pizarra Táctica IA
      </text>

      {/* Controles 2D / 3D / Invertir Campo */}
      <rect x="340" y="13" width="134" height="36" rx="10" fill="#1E293B" />
      <rect x="344" y="17" width="60" height="28" rx="7" fill="#10B981" />
      <text x="364" y="36" fill="#031510" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
        2D
      </text>
      <text x="424" y="36" fill="#CBD5E1" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">
        3D
      </text>

      <rect x="492" y="13" width="174" height="36" rx="10" fill="#1E293B" stroke="#334155" strokeWidth="1" />
      <text x="514" y="36" fill="#E2E8F0" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">
        ⇄ Invertir Campo
      </text>

      <rect x="684" y="13" width="136" height="36" rx="10" fill="#1E293B" stroke="#334155" strokeWidth="1" />
      <text x="704" y="36" fill="#34D399" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">
        Fútbol 11
      </text>

      <rect x="960" y="13" width="212" height="36" rx="10" fill="#10B981" />
      <text x="984" y="36" fill="#031510" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
        Exportar Video / PDF
      </text>

      {/* Campo táctico principal */}
      <rect x="28" y="86" width="800" height="548" rx="18" fill="url(#pitchGrad)" stroke="#10B981" strokeOpacity="0.45" strokeWidth="2" />
      {/* Líneas del campo */}
      <rect x="58" y="116" width="740" height="488" rx="4" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2.5" />
      <line x1="428" y1="116" x2="428" y2="604" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2.5" />
      <circle cx="428" cy="360" r="68" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2.5" />
      <circle cx="428" cy="360" r="4" fill="#34D399" />

      {/* Áreas */}
      <rect x="58" y="230" width="112" height="260" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2.5" />
      <rect x="58" y="294" width="44" height="132" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2.5" />
      <rect x="686" y="230" width="112" height="260" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2.5" />
      <rect x="754" y="294" width="44" height="132" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2.5" />

      {/* Trayectorias tácticas y pases */}
      <path d="M 190 360 Q 290 250 385 245" fill="none" stroke="#F8FAFC" strokeWidth="3.5" strokeDasharray="8 6" />
      <path d="M 385 245 L 555 188" fill="none" stroke="#34D399" strokeWidth="4" />
      <polygon points="566,184 548,181 553,198" fill="#34D399" />
      <path d="M 455 430 Q 545 450 618 372" fill="none" stroke="#FBBF24" strokeWidth="3.5" strokeDasharray="7 6" />
      <polygon points="626,363 609,369 620,381" fill="#FBBF24" />

      {/* Fichas equipo local (Esmeralda) */}
      <circle cx="92" cy="360" r="18" fill="#10B981" stroke="#031510" strokeWidth="3" />
      <text x="86" y="366" fill="#031510" fontSize="15" fontWeight="800" fontFamily="system-ui, sans-serif">1</text>

      <circle cx="190" cy="240" r="18" fill="#10B981" stroke="#031510" strokeWidth="3" />
      <text x="184" y="246" fill="#031510" fontSize="15" fontWeight="800" fontFamily="system-ui, sans-serif">4</text>

      <circle cx="190" cy="360" r="18" fill="#10B981" stroke="#031510" strokeWidth="3" />
      <text x="184" y="366" fill="#031510" fontSize="15" fontWeight="800" fontFamily="system-ui, sans-serif">5</text>

      <circle cx="204" cy="480" r="18" fill="#10B981" stroke="#031510" strokeWidth="3" />
      <text x="198" y="486" fill="#031510" fontSize="15" fontWeight="800" fontFamily="system-ui, sans-serif">3</text>

      <circle cx="385" cy="245" r="18" fill="#10B981" stroke="#031510" strokeWidth="3" />
      <text x="379" y="251" fill="#031510" fontSize="15" fontWeight="800" fontFamily="system-ui, sans-serif">8</text>

      <circle cx="455" cy="430" r="18" fill="#10B981" stroke="#031510" strokeWidth="3" />
      <text x="444" y="436" fill="#031510" fontSize="15" fontWeight="800" fontFamily="system-ui, sans-serif">10</text>

      <circle cx="566" cy="184" r="18" fill="#10B981" stroke="#F8FAFC" strokeWidth="3" />
      <text x="560" y="190" fill="#031510" fontSize="15" fontWeight="800" fontFamily="system-ui, sans-serif">7</text>

      <circle cx="626" cy="360" r="18" fill="#10B981" stroke="#031510" strokeWidth="3" />
      <text x="620" y="366" fill="#031510" fontSize="15" fontWeight="800" fontFamily="system-ui, sans-serif">9</text>

      {/* Balón */}
      <circle cx="385" cy="218" r="9" fill="#F8FAFC" stroke="#0B1120" strokeWidth="2.5" />

      {/* Fichas equipo rival (Azul cielo) */}
      <circle cx="505" cy="275" r="17" fill="#38BDF8" stroke="#0B1120" strokeWidth="3" />
      <circle cx="535" cy="395" r="17" fill="#38BDF8" stroke="#0B1120" strokeWidth="3" />
      <circle cx="655" cy="255" r="17" fill="#38BDF8" stroke="#0B1120" strokeWidth="3" />
      <circle cx="668" cy="445" r="17" fill="#38BDF8" stroke="#0B1120" strokeWidth="3" />
      <circle cx="764" cy="360" r="17" fill="#38BDF8" stroke="#0B1120" strokeWidth="3" />

      {/* Panel lateral Asistente Metodológico IA */}
      <rect x="852" y="86" width="320" height="548" rx="18" fill="url(#panelGrad)" stroke="#1E293B" strokeWidth="2" />
      <rect x="872" y="108" width="280" height="44" rx="10" fill="#10B981" fillOpacity="0.14" stroke="#10B981" strokeOpacity="0.4" />
      <text x="890" y="135" fill="#34D399" fontSize="16" fontWeight="700" fontFamily="system-ui, sans-serif">
        ✦ Asistente Metodológico IA
      </text>

      {/* Prompt dictado por voz */}
      <rect x="872" y="172" width="280" height="92" rx="12" fill="#0B1120" stroke="#334155" />
      <text x="890" y="198" fill="#94A3B8" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">
        Objetivo dictado por voz:
      </text>
      <text x="890" y="224" fill="#F8FAFC" fontSize="14" fontFamily="system-ui, sans-serif">
        “Salida bajo presión 4-3-3 con
      </text>
      <text x="890" y="246" fill="#F8FAFC" fontSize="14" fontFamily="system-ui, sans-serif">
        tercer hombre por banda derecha”
      </text>

      {/* Respuesta estructurada */}
      <rect x="872" y="284" width="280" height="256" rx="12" fill="#0B1120" stroke="#1E293B" />
      <text x="890" y="314" fill="#34D399" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
        Estructura generada:
      </text>
      <text x="890" y="346" fill="#E2E8F0" fontSize="14" fontFamily="system-ui, sans-serif">
        • Fase 1: Atraer interior rival
      </text>
      <text x="890" y="378" fill="#E2E8F0" fontSize="14" fontFamily="system-ui, sans-serif">
        • Fase 2: Descarga de cara al 8
      </text>
      <text x="890" y="410" fill="#E2E8F0" fontSize="14" fontFamily="system-ui, sans-serif">
        • Fase 3: Ruptura del extremo 7
      </text>
      <text x="890" y="446" fill="#94A3B8" fontSize="13" fontFamily="system-ui, sans-serif">
        Duración sugerida: 18 min · 3 series
      </text>
      <rect x="890" y="472" width="244" height="44" rx="10" fill="#10B981" />
      <text x="932" y="500" fill="#031510" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
        Aplicar jugada en pizarra
      </text>

      {/* Indicador micrófono */}
      <rect x="872" y="562" width="280" height="50" rx="12" fill="#1E293B" />
      <circle cx="904" cy="587" r="11" fill="#10B981" fillOpacity="0.2" stroke="#34D399" />
      <text x="926" y="592" fill="#E2E8F0" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">
        Dictar nuevo ejercicio por voz
      </text>

      {/* Barra inferior de animación */}
      <rect x="28" y="654" width="1144" height="70" rx="16" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
      <circle cx="72" cy="689" r="19" fill="#10B981" />
      <polygon points="67,679 83,689 67,699" fill="#031510" />
      <text x="108" y="694" fill="#F8FAFC" fontSize="15" fontWeight="600" fontFamily="system-ui, sans-serif">
        Paso 2 / 4
      </text>

      {/* Barra de progreso */}
      <rect x="210" y="683" width="660" height="12" rx="6" fill="#1E293B" />
      <rect x="210" y="683" width="330" height="12" rx="6" fill="#10B981" />
      <circle cx="540" cy="689" r="9" fill="#F8FAFC" />

      {/* Velocidades */}
      <rect x="900" y="670" width="66" height="38" rx="9" fill="#1E293B" />
      <text x="918" y="694" fill="#CBD5E1" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">0.5x</text>
      <rect x="978" y="670" width="66" height="38" rx="9" fill="#10B981" />
      <text x="1001" y="694" fill="#031510" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">1x</text>
      <rect x="1056" y="670" width="66" height="38" rx="9" fill="#1E293B" />
      <text x="1074" y="694" fill="#CBD5E1" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">1.5x</text>
    </svg>
  );
}

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="bg-tactical-grid relative overflow-hidden border-b border-slate-800/80 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-300 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>Acceso Anticipado · 100% Gratis por tiempo limitado</span>
          </div>

          <h1 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            Diseña tus entrenamientos y jugadas tácticas en 2 minutos con Inteligencia Artificial
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Pizarra táctica 2D y 3D con Asistente Metodológico IA, animaciones fluidas y exportación
            a video y PDF. Funciona en PC, tablet y celular sin instalar nada.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={SITE_CONFIG.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] touch-manipulation items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-semibold text-[#031510] shadow-lg shadow-emerald-950/50 transition-colors hover:bg-emerald-400"
            >
              <span>Probar Gratis Ahora</span>
              <ArrowUpRightIcon className="h-5 w-5" />
            </a>

            <a
              href="#feedback"
              className="inline-flex min-h-[48px] touch-manipulation items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-base font-semibold text-slate-100 transition-colors hover:border-emerald-500/50 hover:bg-slate-800"
            >
              Dejar una sugerencia
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300">
            <li className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-emerald-400" />
              <span>Fútbol 11, Fútbol 9 y formativo</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-emerald-400" />
              <span>Sin tarjeta ni descargas</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-emerald-400" />
              <span>Exportación MP4 y PDF</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0F172A] shadow-2xl shadow-black/60">
            <div className="aspect-[16/10] w-full">
              {SITE_CONFIG.hasHeroCapture ? (
                <img
                  src={SITE_CONFIG.heroImagePath}
                  alt="Captura de Pizarra Táctica IA mostrando campo en 2D y 3D, animaciones y Asistente Metodológico"
                  width={SITE_CONFIG.heroImageWidth}
                  height={SITE_CONFIG.heroImageHeight}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <HeroBoardMockup />
              )}
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-slate-400 sm:text-right">
            Vista interactiva 2D/3D · Compatible con PC, tablet y celular (PWA)
          </p>
        </div>
      </div>
    </section>
  );
}

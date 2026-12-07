import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "../config/site";
import { DEMO_CAPTURES, DEMO_VIDEO_TABS } from "../data/demoShowcase";
import type {
  DemoCaptureId,
  DemoCaptureItem,
  DemoVideoTabId,
} from "../types/landing";
import { ArrowUpRightIcon, CloseIcon } from "./icons";

function CaptureFallbackPreview({
  captureId,
  title,
}: {
  readonly captureId: DemoCaptureId;
  readonly title: string;
}) {
  switch (captureId) {
    case "2d-animacion":
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`Vista previa de ${title}`}
          className="h-full w-full select-none bg-[#0B1120]"
        >
          <rect width="800" height="500" fill="#0B1120" />
          <rect x="40" y="34" width="720" height="360" rx="16" fill="#0D3B2A" stroke="#10B981" strokeOpacity="0.45" strokeWidth="2" />
          <rect x="70" y="60" width="660" height="308" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2" />
          <line x1="400" y1="60" x2="400" y2="368" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2" />
          <circle cx="400" cy="214" r="48" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2" />
          <path d="M 190 214 Q 290 130 390 140 L 560 120" fill="none" stroke="#F8FAFC" strokeWidth="3.5" strokeDasharray="8 6" />
          <path d="M 410 280 L 590 220" fill="none" stroke="#34D399" strokeWidth="4" />
          <circle cx="190" cy="214" r="14" fill="#10B981" stroke="#031510" strokeWidth="2.5" />
          <circle cx="390" cy="140" r="14" fill="#10B981" stroke="#031510" strokeWidth="2.5" />
          <circle cx="410" cy="280" r="14" fill="#10B981" stroke="#031510" strokeWidth="2.5" />
          <circle cx="560" cy="120" r="14" fill="#10B981" stroke="#F8FAFC" strokeWidth="2.5" />
          <circle cx="590" cy="220" r="14" fill="#38BDF8" stroke="#0B1120" strokeWidth="2.5" />
          <rect x="40" y="412" width="720" height="54" rx="12" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
          <circle cx="78" cy="439" r="14" fill="#10B981" />
          <polygon points="74,432 86,439 74,446" fill="#031510" />
          <rect x="112" y="434" width="420" height="10" rx="5" fill="#1E293B" />
          <rect x="112" y="434" width="230" height="10" rx="5" fill="#10B981" />
          <rect x="560" y="423" width="54" height="32" rx="7" fill="#1E293B" />
          <text x="573" y="444" fill="#CBD5E1" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">0.5x</text>
          <rect x="622" y="423" width="54" height="32" rx="7" fill="#10B981" />
          <text x="641" y="444" fill="#031510" fontSize="13" fontWeight="700" fontFamily="system-ui, sans-serif">1x</text>
          <rect x="684" y="423" width="54" height="32" rx="7" fill="#1E293B" />
          <text x="697" y="444" fill="#CBD5E1" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">1.5x</text>
        </svg>
      );

    case "vista-3d":
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`Vista previa de ${title}`}
          className="h-full w-full select-none bg-[#0B1120]"
        >
          <rect width="800" height="500" fill="#0B1120" />
          <polygon points="150,115 650,115 750,415 50,415" fill="#0D3B2A" stroke="#10B981" strokeOpacity="0.6" strokeWidth="2.5" />
          <line x1="400" y1="115" x2="400" y2="415" stroke="#34D399" strokeOpacity="0.45" strokeWidth="2" />
          <ellipse cx="400" cy="255" rx="72" ry="38" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2" />
          <polygon points="120,205 220,205 205,315 88,315" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2" />
          <polygon points="580,205 680,205 712,315 595,315" fill="none" stroke="#34D399" strokeOpacity="0.5" strokeWidth="2" />
          <path d="M 240 285 Q 360 195 495 215" fill="none" stroke="#FBBF24" strokeWidth="3.5" strokeDasharray="7 5" />
          <ellipse cx="240" cy="295" rx="16" ry="7" fill="#031510" fillOpacity="0.6" />
          <circle cx="240" cy="276" r="15" fill="#10B981" stroke="#F8FAFC" strokeWidth="2.5" />
          <ellipse cx="495" cy="224" rx="15" ry="7" fill="#031510" fillOpacity="0.6" />
          <circle cx="495" cy="206" r="14" fill="#10B981" stroke="#031510" strokeWidth="2.5" />
          <ellipse cx="415" cy="336" rx="16" ry="7" fill="#031510" fillOpacity="0.6" />
          <circle cx="415" cy="318" r="15" fill="#38BDF8" stroke="#0B1120" strokeWidth="2.5" />
          <rect x="44" y="34" width="128" height="36" rx="10" fill="#10B981" />
          <text x="64" y="57" fill="#031510" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">Vista 3D Activa</text>
        </svg>
      );

    case "asistente-ia":
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`Vista previa de ${title}`}
          className="h-full w-full select-none bg-[#0B1120]"
        >
          <rect width="800" height="500" fill="#0B1120" />
          <rect x="48" y="38" width="704" height="424" rx="18" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
          <rect x="76" y="64" width="320" height="42" rx="10" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeOpacity="0.4" />
          <text x="96" y="90" fill="#34D399" fontSize="16" fontWeight="700" fontFamily="system-ui, sans-serif">✦ Asistente Metodológico IA + Voz</text>
          <rect x="76" y="126" width="648" height="84" rx="12" fill="#0B1120" stroke="#334155" />
          <circle cx="116" cy="168" r="20" fill="#10B981" />
          <rect x="111" y="157" width="10" height="16" rx="5" fill="#031510" />
          <path d="M 105 168 A 11 11 0 0 0 127 168" fill="none" stroke="#031510" strokeWidth="2.5" />
          <text x="154" y="160" fill="#94A3B8" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">Dictado por voz detectado:</text>
          <text x="154" y="186" fill="#F8FAFC" fontSize="16" fontWeight="600" fontFamily="system-ui, sans-serif">“Rondo 4 vs 2 con transición rápida en Fútbol 9”</text>
          <rect x="76" y="228" width="648" height="206" rx="12" fill="#0B1120" stroke="#1E293B" />
          <text x="100" y="262" fill="#34D399" fontSize="15" fontWeight="700" fontFamily="system-ui, sans-serif">Ejercicio generado automáticamente:</text>
          <text x="100" y="298" fill="#E2E8F0" fontSize="15" fontFamily="system-ui, sans-serif">• Espacio: Cuadrado 18×18 m + 2 mini arcos</text>
          <text x="100" y="330" fill="#E2E8F0" fontSize="15" fontFamily="system-ui, sans-serif">• Consigna: Máximo 2 toques y presión tras pérdida</text>
          <text x="100" y="362" fill="#E2E8F0" fontSize="15" fontFamily="system-ui, sans-serif">• Carga: 4 bloques de 3 min (pausa 90 s)</text>
          <rect x="100" y="382" width="240" height="36" rx="8" fill="#10B981" />
          <text x="128" y="405" fill="#031510" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">Dibujar en la pizarra →</text>
        </svg>
      );

    case "ficha-pdf":
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`Vista previa de ${title}`}
          className="h-full w-full select-none bg-[#0B1120]"
        >
          <rect width="800" height="500" fill="#0B1120" />
          <rect x="90" y="34" width="620" height="432" rx="16" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="120" y="62" width="560" height="54" rx="10" fill="#1E293B" />
          <text x="142" y="95" fill="#F8FAFC" fontSize="18" fontWeight="700" fontFamily="system-ui, sans-serif">Ficha Metodológica · Sesión Juvenil</text>
          <rect x="576" y="73" width="84" height="32" rx="8" fill="#10B981" />
          <text x="602" y="94" fill="#031510" fontSize="14" fontWeight="800" fontFamily="system-ui, sans-serif">PDF</text>
          <rect x="120" y="136" width="276" height="210" rx="12" fill="#0D3B2A" stroke="#10B981" strokeOpacity="0.45" />
          <line x1="258" y1="136" x2="258" y2="346" stroke="#34D399" strokeOpacity="0.4" strokeWidth="2" />
          <circle cx="258" cy="241" r="32" fill="none" stroke="#34D399" strokeOpacity="0.4" strokeWidth="2" />
          <circle cx="195" cy="215" r="11" fill="#10B981" />
          <circle cx="235" cy="275" r="11" fill="#10B981" />
          <circle cx="320" cy="220" r="11" fill="#38BDF8" />
          <rect x="418" y="136" width="262" height="210" rx="12" fill="#0B1120" stroke="#1E293B" />
          <text x="438" y="168" fill="#34D399" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">Objetivo táctico:</text>
          <rect x="438" y="184" width="212" height="10" rx="5" fill="#334155" />
          <rect x="438" y="206" width="184" height="10" rx="5" fill="#334155" />
          <text x="438" y="246" fill="#34D399" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">Consignas clave:</text>
          <rect x="438" y="262" width="220" height="10" rx="5" fill="#334155" />
          <rect x="438" y="284" width="170" height="10" rx="5" fill="#334155" />
          <rect x="438" y="306" width="196" height="10" rx="5" fill="#334155" />
          <rect x="120" y="368" width="270" height="66" rx="10" fill="#10B981" />
          <text x="168" y="407" fill="#031510" fontSize="15" fontWeight="700" fontFamily="system-ui, sans-serif">Descargar Ficha PDF</text>
          <rect x="410" y="368" width="270" height="66" rx="10" fill="#1E293B" stroke="#334155" />
          <text x="466" y="407" fill="#F8FAFC" fontSize="15" fontWeight="600" fontFamily="system-ui, sans-serif">Exportar Video MP4</text>
        </svg>
      );
  }
}

export function DemoShowcase() {
  const [activeTabId, setActiveTabId] = useState<DemoVideoTabId>("pizarra-2d-3d");
  const [failedVideoIds, setFailedVideoIds] = useState<Partial<Record<DemoVideoTabId, boolean>>>({});
  const [failedCaptureIds, setFailedCaptureIds] = useState<Partial<Record<DemoCaptureId, boolean>>>({});
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activeTab =
    DEMO_VIDEO_TABS.find((tab) => tab.id === activeTabId) ?? DEMO_VIDEO_TABS[0];

  const selectedCapture: DemoCaptureItem | undefined =
    selectedIndex !== null ? DEMO_CAPTURES[selectedIndex] : undefined;

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const showPreviousCapture = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) {
        return null;
      }
      return (prev - 1 + DEMO_CAPTURES.length) % DEMO_CAPTURES.length;
    });
  }, []);

  const showNextCapture = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) {
        return null;
      }
      return (prev + 1) % DEMO_CAPTURES.length;
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPreviousCapture();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNextCapture();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPreviousCapture, showNextCapture]);

  const markVideoFailed = (id: DemoVideoTabId) => {
    setFailedVideoIds((prev) => ({ ...prev, [id]: true }));
  };

  const markCaptureFailed = (id: DemoCaptureId) => {
    setFailedCaptureIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="demo"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0D1526] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wider text-emerald-400 uppercase">
            Demostración visual
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Mirá la pizarra en acción
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Explora cómo se diseñan, animan y exportan ejercicios reales en segundos desde
            cualquier pantalla.
          </p>
        </div>

        {/* A. Bloque Principal de Video */}
        {activeTab && (
          <div className="mx-auto mt-10 max-w-4xl">
            <div
              role="tablist"
              aria-label="Seleccionar video demostrativo"
              className="flex flex-col gap-2.5 md:flex-row md:flex-wrap md:justify-center"
            >
              {DEMO_VIDEO_TABS.map((tab) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`demo-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`demo-panel-${tab.id}`}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`inline-flex min-h-[44px] touch-manipulation items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                      isSelected
                        ? "bg-emerald-500 text-[#031510] shadow-sm"
                        : "border border-slate-700 bg-slate-900/90 text-slate-200 hover:border-emerald-500/50 hover:text-white"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs ${
                        isSelected
                          ? "bg-[#031510]/15 text-[#031510]"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {tab.duration}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`demo-panel-${activeTab.id}`}
              aria-labelledby={`demo-tab-${activeTab.id}`}
              className="mt-5"
            >
              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B1120] shadow-2xl">
                {SITE_CONFIG.hasDemoVideos && !failedVideoIds[activeTab.id] ? (
                  <video
                    key={activeTab.id}
                    controls
                    playsInline
                    preload="none"
                    poster={activeTab.posterSrc}
                    onError={() => markVideoFailed(activeTab.id)}
                    className="h-full w-full object-cover"
                  >
                    <source src={activeTab.videoSrc} type="video/mp4" />
                    Tu navegador no admite la reproducción de video MP4.
                  </video>
                ) : (
                  <div className="bg-tactical-grid flex h-full w-full flex-col items-center justify-center px-5 py-6 text-center sm:px-10">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                      <span>Video demo próximamente</span>
                    </span>

                    <p className="mt-4 text-lg font-bold text-white sm:text-2xl">
                      {activeTab.label}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={SITE_CONFIG.appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] touch-manipulation items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#031510] transition-colors hover:bg-emerald-400"
                      >
                        <span>Probar en la pizarra real ahora</span>
                        <ArrowUpRightIcon className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-3 text-center text-sm text-slate-300">
                {activeTab.description}
              </p>
            </div>
          </div>
        )}

        {/* B. Galería Interactiva y Responsiva */}
        <div className="mt-14">
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <p className="text-sm font-semibold text-slate-200">
              Capturas clave de la plataforma
            </p>
            <p className="text-xs text-slate-400">
              Toca cualquier tarjeta para ampliarla en pantalla completa
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {DEMO_CAPTURES.map((capture, index) => {
              const showRealImage =
                SITE_CONFIG.hasDemoCaptures && !failedCaptureIds[capture.id];

              return (
                <article key={capture.id} className="flex">
                  <button
                    type="button"
                    onClick={(event) => {
                      lastTriggerRef.current = event.currentTarget;
                      setSelectedIndex(index);
                    }}
                    aria-label={`Ampliar captura: ${capture.title}`}
                    className="group flex min-h-[44px] w-full touch-manipulation flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] text-left transition-colors hover:border-emerald-500/50 focus-visible:border-emerald-400"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800 bg-[#0B1120]">
                      {showRealImage ? (
                        <img
                          src={capture.imageSrc}
                          alt={capture.alt}
                          width={capture.width}
                          height={capture.height}
                          loading="lazy"
                          decoding="async"
                          onError={() => markCaptureFailed(capture.id)}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <CaptureFallbackPreview
                          captureId={capture.id}
                          title={capture.title}
                        />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="inline-block rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                          {capture.badge}
                        </span>
                        <h3 className="mt-3 text-base font-bold text-white group-hover:text-emerald-300">
                          {capture.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                          {capture.description}
                        </p>
                      </div>

                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                        <span>Ampliar vista</span>
                        <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* C. Lightbox / Modal ligero nativo de React */}
      {selectedCapture && selectedIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-lightbox-title"
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0F172A] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 bg-[#0B1120] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <span className="text-xs font-semibold text-emerald-400">
                  {selectedCapture.badge}
                </span>
                <h3
                  id="demo-lightbox-title"
                  className="truncate text-base font-bold text-white sm:text-lg"
                >
                  {selectedCapture.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Cerrar vista ampliada"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 touch-manipulation items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0B1120]">
                {SITE_CONFIG.hasDemoCaptures && !failedCaptureIds[selectedCapture.id] ? (
                  <img
                    src={selectedCapture.imageSrc}
                    alt={selectedCapture.alt}
                    width={selectedCapture.width}
                    height={selectedCapture.height}
                    decoding="async"
                    onError={() => markCaptureFailed(selectedCapture.id)}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <CaptureFallbackPreview
                    captureId={selectedCapture.id}
                    title={selectedCapture.title}
                  />
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedCapture.description}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-slate-800 bg-[#0B1120] px-4 py-3 sm:px-6">
              <button
                type="button"
                onClick={showPreviousCapture}
                className="inline-flex min-h-[44px] touch-manipulation items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-white"
              >
                ← Anterior
              </button>

              <span className="text-xs font-semibold text-slate-400">
                {selectedIndex + 1} / {DEMO_CAPTURES.length}
              </span>

              <button
                type="button"
                onClick={showNextCapture}
                className="inline-flex min-h-[44px] touch-manipulation items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-white"
              >
                Siguiente →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

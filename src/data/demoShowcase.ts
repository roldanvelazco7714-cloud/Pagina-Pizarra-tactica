import type { DemoCaptureItem, DemoVideoTab } from "../types/landing";

export const DEMO_VIDEO_TABS: readonly DemoVideoTab[] = [
  {
    id: "pizarra-2d-3d",
    label: "Pizarra 2D/3D y Animación",
    shortLabel: "Pizarra 2D/3D",
    duration: "25 s",
    description:
      "Recorrido rápido por la pizarra táctica: cambio instantáneo entre vista 2D y 3D, invertir campo, trazado de pases y reproducción animada en 0.5x, 1x y 1.5x.",
    videoSrc: "/media/demo-principal.mp4",
    posterSrc: "/media/demo-principal-poster.webp",
  },
  {
    id: "asistente-ia-voz",
    label: "Asistente IA + Dictado por Voz",
    shortLabel: "Asistente IA + Voz",
    duration: "20 s",
    description:
      "Mira cómo dictar un objetivo por micrófono o texto para que el Asistente Metodológico IA arme la tarea estructurada lista para editar en el campo.",
    videoSrc: "/media/demo-ia-voz.mp4",
    posterSrc: "/media/demo-ia-voz-poster.webp",
  },
  {
    id: "sistemas-planteles-pf",
    label: "Sistemas, Planteles y PF",
    shortLabel: "Planteles y PF",
    duration: "25 s",
    description:
      "Armá sistemas tácticos, gestioná tu plantel completo, creá fichas individuales de cada jugador y registrá datos de Preparador Físico en un solo lugar.",
    videoSrc: "/media/demo-plantel-pf.mp4",
    posterSrc: "/media/demo-plantel-pf-poster.webp",
  },
] as const;

export const DEMO_CAPTURES: readonly DemoCaptureItem[] = [
  {
    id: "2d-animacion",
    title: "Animación 2D paso a paso",
    badge: "2D + Velocidad",
    description:
      "Graba secuencias cuadro a cuadro con pases inteligentes y control de velocidad 0.5x, 1x y 1.5x.",
    imageSrc: "/media/captura-2d-animacion.webp",
    alt: "Captura de Pizarra Táctica IA en modo 2D mostrando fichas, trayectorias de pase y línea de tiempo animada",
    width: 1200,
    height: 750,
  },
  {
    id: "vista-3d",
    title: "Perspectiva 3D en un clic",
    badge: "Vista 3D",
    description:
      "Cambia a perspectiva real para mostrar líneas de pase, coberturas y espacios libres con claridad.",
    imageSrc: "/media/captura-vista-3d.webp",
    alt: "Captura de Pizarra Táctica IA en perspectiva 3D sobre campo de fútbol con jugadores posicionados",
    width: 1200,
    height: 750,
  },
  {
    id: "asistente-ia",
    title: "Asistente Metodológico IA",
    badge: "IA + Voz",
    description:
      "Dicta por voz o escribe el objetivo de tu sesión y obtén objetivos, variantes y consignas al instante.",
    imageSrc: "/media/captura-asistente-ia.webp",
    alt: "Captura del panel del Asistente Metodológico IA con dictado por voz y ejercicio estructurado",
    width: 1200,
    height: 750,
  },
  {
    id: "ficha-pdf",
    title: "Ficha metodológica en PDF",
    badge: "Exportación PDF/MP4",
    description:
      "Descarga la lámina profesional en PDF o el video MP4 para compartir con tu cuerpo técnico.",
    imageSrc: "/media/captura-ficha-pdf.webp",
    alt: "Vista previa de ficha metodológica exportada en PDF con diagrama táctico y descripción del ejercicio",
    width: 1200,
    height: 750,
  },
] as const;

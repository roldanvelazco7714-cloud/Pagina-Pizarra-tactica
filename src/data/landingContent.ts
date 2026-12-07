import { SITE_CONFIG } from "../config/site";
import type {
  BenefitItem,
  FaqItem,
  FootballCategory,
  FreePlanConfig,
  ProPlanConfig,
  StepItem,
} from "../types/landing";

export const BENEFITS: readonly BenefitItem[] = [
  {
    id: "vista-2d-3d",
    icon: "layers",
    title: "Vista 2D y 3D en un clic",
    description:
      "Explica movimientos con precisión táctica en plano cenital 2D o cambia a perspectiva 3D real para que tus jugadores visualicen espacios y líneas de pase.",
  },
  {
    id: "asistente-ia-voz",
    icon: "sparkles",
    title: "Asistente Metodológico IA + Voz",
    description:
      "Dicta por micrófono o describe tu objetivo táctico y genera ejercicios estructurados al instante con consignas, variantes y carga adaptada.",
  },
  {
    id: "animaciones-paso-a-paso",
    icon: "play",
    title: "Animaciones Paso a Paso",
    description:
      "Graba secuencias tácticas cuadro a cuadro con control de velocidad (0.5x, 1x, 1.5x) y pases inteligentes para mostrar cada transición.",
  },
  {
    id: "canchas-adaptables",
    icon: "pitch",
    title: "Canchas Adaptables e Invertir Campo",
    description:
      "Alterna entre Fútbol 11, Fútbol 9, Media Cancha y Área Grande con espejado horizontal instantáneo para ajustar el sentido de ataque.",
  },
  {
    id: "exportacion-profesional",
    icon: "export",
    title: "Exportación Profesional",
    description:
      "Descarga tus ejercicios en video MP4 para grupos de WhatsApp, y genera fichas metodológicas, reportes individuales de tus jugadores y del plantel completo en PDF listos para imprimir o archivar.",
  },
  {
    id: "multi-dispositivo-pwa",
    icon: "devices",
    title: "Multi-dispositivo (PWA)",
    description:
      "Trabaja cómodo desde tu computadora, tablet o celular directo en el campo de entrenamiento sin descargas pesadas ni instalaciones.",
  },
] as const;

export const STEPS: readonly StepItem[] = [
  {
    number: "01",
    title: "Elige tu cancha y ubica tu equipo",
    description:
      "Selecciona Fútbol 11, Fútbol 9, Media Cancha o Área Grande, coloca fichas y material — o pídeselo directamente al Asistente Metodológico IA.",
  },
  {
    number: "02",
    title: "Anima la jugada o ajusta la metodología",
    description:
      "Crea movimientos paso a paso a 0.5x, 1x o 1.5x, alterna entre vista 2D y 3D o invierte el campo en un clic para pulir cada detalle.",
  },
  {
    number: "03",
    title: "Exporta en PDF o video y compártelo",
    description:
      "Descarga la animación en Video MP4 o la ficha metodológica en PDF y envíasela al instante a tu cuerpo técnico y jugadores.",
  },
] as const;

export const FREE_PLAN: FreePlanConfig = {
  id: "free",
  name: "Plan Gratis",
  subtitle: "Cuenta Gratuita",
  badge: "Sin tarjeta",
  price: "$0",
  priceDetail: "/ siempre",
  registrationNote: "Registro gratuito con email o Google — sin tarjeta",
  features: [
    "Pizarra táctica 2D y 3D completa (F11, F9, Media Cancha y Área)",
    "Asistente Metodológico IA + Dictado por Voz: hasta 6 ejercicios por cuenta",
    "Biblioteca personal: 1 ejercicio guardado",
    "Exportaciones: 1 Video MP4, 1 PDF, 1 PNG y 1 Presentación",
    "Sistemas, Planteles y Datos PF: carga de datos y foto del jugador + descarga de 1 ficha individual de prueba",
    "Cuenta sincronizada en PC, tablet y celular",
  ],
  ctaLabel: "Crear Cuenta Gratis",
  ctaHref: SITE_CONFIG.appUrl,
};

export const PRO_PLAN: ProPlanConfig = {
  id: "pro",
  name: "Plan Pro",
  subtitle: "Cuerpo Técnico Completo",
  badge: "Recomendado",
  monthlyPrice: "USD 6,99",
  monthlyDetail: "/ mes",
  monthlyNote: "Facturación mensual flexible · Cancelá cuando quieras",
  annualPrice: "USD 49",
  annualDetail: "/ año",
  annualSavingsBadge: "Ahorrás más de 2 meses — USD 4,08/mes",
  features: [
    "Todo lo del Plan Gratis, sin límites",
    "Asistente Metodológico IA + Dictado por Voz ilimitado",
    "Biblioteca personal ilimitada (microciclos y sesiones completas)",
    "Exportaciones ilimitadas (Video MP4, PDF, PNG y Presentaciones)",
    "Gestión completa de Sistemas, Planteles, Datos PF y descarga ilimitada de fichas individuales",
    "Acceso sincronizado en PC, Tablet y Celular (PWA)",
  ],
  ctaLabel: "Pasarme a Plan Pro",
};

export const FOOTBALL_CATEGORIES: readonly FootballCategory[] = [
  "Fútbol Infantil",
  "Juvenil",
  "Amateur",
  "Profesional",
] as const;

export const FAQS: readonly FaqItem[] = [
  {
    id: "faq-instalacion",
    question:
      "¿Necesito instalar algún programa o aplicación para usar Pizarra Táctica IA?",
    answer:
      "No. Funciona directamente desde el navegador en computadora, tablet y celular sin descargas obligatorias. Además, al ser una PWA, puedes fijarla en tu pantalla de inicio si quieres acceso directo en el campo.",
  },
  {
    id: "faq-categorias",
    question: "¿Sirve para fútbol formativo, Fútbol 9 y Fútbol 11?",
    answer:
      "Sí. Incluye canchas adaptables para Fútbol 11, Fútbol 9, Media Cancha y Área Grande, con opción de invertir el campo al instante para trabajar fútbol infantil, juvenil, amateur o profesional.",
  },
  {
    id: "faq-costo",
    question: "¿Cuánto cuesta hoy usar la pizarra?",
    answer:
      "Actualmente está en etapa de Acceso Anticipado 100% gratis ($0/mes), sin tarjeta de crédito ni cobros activos. Incluye pizarra 2D y 3D, Asistente IA, animaciones y exportación.",
  },
  {
    id: "faq-exportar",
    question:
      "¿Puedo compartir mis jugadas y sesiones con el cuerpo técnico o jugadores?",
    answer:
      "Sí. Puedes grabar animaciones paso a paso con control de velocidad (0.5x, 1x, 1.5x) y exportar tus ejercicios en video MP4 y fichas metodológicas en PDF listas para enviar.",
  },
  {
    id: "faq-ia-voz",
    question:
      "¿Cómo funciona el Asistente Metodológico IA y el dictado por voz?",
    answer:
      "Puedes escribir o dictar por voz tu objetivo de entrenamiento (por ejemplo, salida bajo presión en Fútbol 9) y el asistente genera una propuesta metodológica estructurada lista para ajustar en la pizarra.",
  },
  {
    id: "faq-contacto",
    question: "¿Cómo puedo enviar sugerencias o reportar un problema?",
    answer:
      "Puedes usar el formulario de impresiones en esta página, el botón de envío dentro del chatbot de ayuda o escribirnos directamente a pizarratacticaia@gmail.com.",
  },
] as const;

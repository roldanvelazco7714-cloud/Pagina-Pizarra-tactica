import { SITE_CONFIG } from "../config/site";
import type { KnowledgeEntry, QuickQuestion } from "../types/landing";

export const QUICK_QUESTIONS: readonly QuickQuestion[] = [
  {
    id: "q-gratis",
    label: "¿Es 100% gratis?",
    query: "¿Es gratis usar la pizarra ahora?",
  },
  {
    id: "q-dispositivos",
    label: "¿Funciona en celular y PC?",
    query: "¿Funciona en PC, tablet y celular sin instalar?",
  },
  {
    id: "q-2d-3d",
    label: "Vista 2D / 3D e invertir",
    query: "¿Cómo uso la vista 2D/3D e invertir campo?",
  },
  {
    id: "q-exportar",
    label: "Exportar Video y PDF",
    query: "¿Cómo exporto en video MP4 y PDF?",
  },
  {
    id: "q-ia",
    label: "Asistente IA y voz",
    query: "¿Cómo funciona el Asistente Metodológico IA?",
  },
] as const;

const KNOWLEDGE_BASE: readonly KnowledgeEntry[] = [
  {
    id: "precio-acceso",
    keywords: [
      "gratis",
      "gratuito",
      "precio",
      "costo",
      "cuesta",
      "pagar",
      "pago",
      "tarjeta",
      "plan",
      "pro",
      "beta",
      "anticipado",
      "cobro",
    ],
    answer:
      "Ahora mismo Pizarra Táctica IA está en Acceso Anticipado $0/mes (100% gratis y sin tarjeta). Tienes acceso completo a vista 2D y 3D, Asistente IA, animaciones y exportación a video MP4 y PDF. El futuro Plan Pro aún está en etapa Beta ($0, sin cobros activos).",
  },
  {
    id: "dispositivos-pwa",
    keywords: [
      "pc",
      "computadora",
      "notebook",
      "tablet",
      "ipad",
      "celular",
      "movil",
      "telefono",
      "android",
      "iphone",
      "ios",
      "instalar",
      "descargar",
      "app",
      "pwa",
      "navegador",
      "funciona",
    ],
    answer:
      "Funciona directo en el navegador desde PC, tablet o celular sin instalar nada obligatorio. Además es una PWA: si quieres tenerla como ícono en tu pantalla de inicio para usarla en la cancha, puedes añadirla desde el menú de tu navegador.",
  },
  {
    id: "vista-2d-3d-campo",
    keywords: [
      "2d",
      "3d",
      "vista",
      "perspectiva",
      "camara",
      "invertir",
      "espejo",
      "espejado",
      "dar vuelta",
      "voltear",
      "cancha",
      "campo",
      "futbol 11",
      "futbol 9",
      "media cancha",
      "area grande",
      "formativo",
      "infantil",
    ],
    answer:
      "Dentro de la pizarra puedes alternar entre vista táctica 2D y perspectiva 3D en un clic. También tienes selector de canchas (Fútbol 11, Fútbol 9, Media Cancha y Área Grande) y el botón de Invertir Campo para espejar horizontalmente la disposición al instante.",
  },
  {
    id: "exportar-animaciones",
    keywords: [
      "exportar",
      "video",
      "mp4",
      "pdf",
      "ficha",
      "descarga",
      "compartir",
      "whatsapp",
      "animar",
      "animacion",
      "velocidad",
      "0.5x",
      "1.5x",
      "pase",
      "pases",
      "grabar",
    ],
    answer:
      "Puedes armar animaciones paso a paso con pases inteligentes y reproducirlas a 0.5x, 1x o 1.5x. Al terminar, exportas la secuencia en Video MP4 para compartirla con tus jugadores o generas una ficha metodológica en PDF lista para imprimir.",
  },
  {
    id: "asistente-ia-voz",
    keywords: [
      "ia",
      "inteligencia artificial",
      "asistente",
      "metodologico",
      "metodologia",
      "voz",
      "dictar",
      "dictado",
      "microfono",
      "ejercicio",
      "sesion",
      "entrenamiento",
    ],
    answer:
      "El Asistente Metodológico IA te permite escribir o dictar por voz el objetivo de tu sesión (por ejemplo, presión tras pérdida en Fútbol 9 o salida desde arco en Fútbol 11) y genera ejercicios estructurados listos para ajustar sobre el campo.",
  },
  {
    id: "contacto-soporte",
    keywords: [
      "contacto",
      "correo",
      "email",
      "gmail",
      "equipo",
      "soporte",
      "ayuda",
      "error",
      "bug",
      "problema",
      "sugerencia",
      "idea",
      "feedback",
    ],
    answer: `Puedes enviar tu consulta o el resumen de este chat directo a nuestro equipo usando el botón "Enviar mi consulta o resumen al equipo" aquí abajo, usar el formulario de Sugerencias en la página o escribirnos a ${SITE_CONFIG.contactEmail}.`,
  },
] as const;

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function getAssistantReply(query: string): {
  readonly text: string;
  readonly matched: boolean;
} {
  const normalized = normalizeText(query);

  if (!normalized) {
    return {
      matched: false,
      text: "Cuéntame tu duda sobre la pizarra (vista 2D/3D, exportación a video/PDF, Asistente IA o dispositivos) o elige una pregunta rápida arriba.",
    };
  }

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (normalized.includes(keyword)) {
        score += keyword.includes(" ") ? 3 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return {
      matched: true,
      text: bestEntry.answer,
    };
  }

  return {
    matched: false,
    text: `No encontré una respuesta exacta para esa consulta, pero puedo enviarle esta conversación a nuestro equipo (${SITE_CONFIG.contactEmail}) con el botón "Enviar mi consulta o resumen al equipo" aquí abajo, o puedes probar la app gratis en ${SITE_CONFIG.appUrl}.`,
  };
}

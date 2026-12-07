import { SITE_CONFIG } from "../config/site";
import { FOOTBALL_CATEGORIES } from "../data/landingContent";
import type {
  ChatReportSubmission,
  FeedbackSubmission,
  FootballCategory,
  Web3FormsResult,
} from "../types/landing";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const REQUEST_TIMEOUT_MS = 12_000;
const MAX_CHAT_MESSAGES_IN_REPORT = 30;
const MAX_CHAT_REPORT_CHARS = 6_000;
const MIN_FEEDBACK_COMMENT_CHARS = 8;

interface Web3FormsApiResponse {
  readonly success: boolean;
  readonly message?: string;
}

interface Web3FormsPayload {
  readonly access_key: string;
  readonly subject: string;
  readonly from_name: string;
  readonly message: string;
  readonly botcheck: boolean;
  readonly email?: string;
  readonly replyto?: string;
}

function isWeb3FormsApiResponse(value: unknown): value is Web3FormsApiResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as { success?: unknown; message?: unknown };
  const hasValidSuccess = typeof candidate.success === "boolean";
  const hasValidMessage =
    candidate.message === undefined || typeof candidate.message === "string";
  return hasValidSuccess && hasValidMessage;
}

function sanitizeSingleLine(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultilineText(value: string, maxLength: number): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, maxLength);
}

export function isValidOptionalEmail(rawEmail: string): boolean {
  const clean = rawEmail.trim();
  if (!clean) {
    return true;
  }
  if (clean.length > 120 || /[\u0000-\u001F\u007F]/.test(clean)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
}

export function getRemainingCooldownSeconds(
  storageKey: string,
  cooldownSeconds: number,
): number {
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) {
      return 0;
    }
    const lastSentAt = Number(raw);
    if (!Number.isFinite(lastSentAt) || lastSentAt <= 0) {
      return 0;
    }
    const elapsedSeconds = Math.floor((Date.now() - lastSentAt) / 1000);
    if (elapsedSeconds < 0) {
      return 0;
    }
    return Math.max(0, cooldownSeconds - elapsedSeconds);
  } catch {
    return 0;
  }
}

export function recordSubmissionTimestamp(storageKey: string): void {
  try {
    window.sessionStorage.setItem(storageKey, String(Date.now()));
  } catch {
    // Ignoramos si sessionStorage está restringido por privacidad del navegador.
  }
}

export function buildMailtoHref(subject: string, body: string): string {
  const params = new URLSearchParams({
    subject: sanitizeSingleLine(subject, 140),
    body: sanitizeMultilineText(body, 1_800),
  });
  return `mailto:${SITE_CONFIG.contactEmail}?${params.toString()}`;
}

async function postToWeb3Forms(params: {
  readonly subject: string;
  readonly fromName: string;
  readonly replyToEmail?: string;
  readonly body: string;
  readonly botcheck: boolean;
}): Promise<Web3FormsResult> {
  const safeSubject = sanitizeSingleLine(params.subject, 140);
  const safeFromName = sanitizeSingleLine(params.fromName, 90) || "Pizarra Táctica IA";
  const mailtoHref = buildMailtoHref(safeSubject, params.body);

  // Honeypot anti-bots: si fue completado automáticamente, descartamos silenciosamente.
  if (params.botcheck) {
    return {
      ok: true,
      message: "Enviado correctamente.",
    };
  }

  const rawEmail = params.replyToEmail ?? "";
  if (!isValidOptionalEmail(rawEmail)) {
    return {
      ok: false,
      reason: "validation",
      message:
        "El email ingresado no tiene un formato válido. Corrígelo o déjalo vacío.",
      mailtoHref,
    };
  }

  const accessKey = import.meta.env.VITE_FEEDBACK_ACCESS_KEY?.trim();
  if (!accessKey) {
    return {
      ok: false,
      reason: "missing_key",
      message:
        "El formulario automático aún no tiene configurada la clave de envío en este entorno. Puedes enviarlo directamente por correo con un clic.",
      mailtoHref,
    };
  }

  const trimmedEmail = sanitizeSingleLine(rawEmail, 120);
  const payload: Web3FormsPayload = {
    access_key: accessKey,
    subject: safeSubject,
    from_name: safeFromName,
    message: params.body,
    botcheck: false,
    ...(trimmedEmail ? { email: trimmedEmail, replyto: trimmedEmail } : {}),
  };

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "strict-origin-when-cross-origin",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const parsed: unknown = await response.json().catch(() => null);

    if (
      !response.ok ||
      !isWeb3FormsApiResponse(parsed) ||
      !parsed.success
    ) {
      const apiMessage = isWeb3FormsApiResponse(parsed)
        ? sanitizeSingleLine(parsed.message ?? "", 180)
        : undefined;
      return {
        ok: false,
        reason: "api_error",
        message:
          apiMessage ||
          "No pudimos entregar el informe en este momento. Puedes enviarlo directo por correo.",
        mailtoHref,
      };
    }

    return {
      ok: true,
      message: "Informe recibido. ¡Gracias por ayudarnos a mejorar la pizarra!",
    };
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        ok: false,
        reason: "timeout",
        message:
          "La conexión tardó demasiado. Puedes reintentar o enviarlo por correo directo.",
        mailtoHref,
      };
    }

    return {
      ok: false,
      reason: "network",
      message:
        "Sin conexión o bloqueo temporal de red. Puedes enviarlo por correo directo.",
      mailtoHref,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function submitFeedbackReport(
  data: FeedbackSubmission,
): Promise<Web3FormsResult> {
  const coachName = sanitizeSingleLine(data.name, 80) || "Entrenador anónimo";
  const rawEmail = data.email.trim();
  const cleanComment = sanitizeMultilineText(data.comment, 1_500);
  const safeCategory: FootballCategory = FOOTBALL_CATEGORIES.includes(data.category)
    ? data.category
    : "Fútbol Infantil";
  const safeRating = Math.min(5, Math.max(1, Math.round(data.rating || 5)));

  if (!data.botcheck && cleanComment.length < MIN_FEEDBACK_COMMENT_CHARS) {
    return {
      ok: false,
      reason: "validation",
      message: `Cuéntanos un poco más en tu comentario (mínimo ${MIN_FEEDBACK_COMMENT_CHARS} caracteres válidos).`,
      mailtoHref: buildMailtoHref(
        `[Feedback Pizarra IA] ${safeRating}/5 - ${safeCategory}`,
        cleanComment,
      ),
    };
  }

  const subject = `[Feedback Pizarra IA] ${safeRating}/5 - ${safeCategory}`;

  const lines = [
    "Nuevo informe de impresiones y sugerencias — Pizarra Táctica IA",
    "--------------------------------------------------------------",
    `Nombre / Apodo: ${coachName}`,
    `Email de contacto: ${sanitizeSingleLine(rawEmail, 120) || "No proporcionado"}`,
    `Categoría: ${safeCategory}`,
    `Calificación: ${safeRating} / 5 estrellas`,
    `Fecha (ISO): ${new Date().toISOString()}`,
    "",
    "Comentario / Sugerencia:",
    cleanComment,
  ];

  return postToWeb3Forms({
    subject,
    fromName: `${coachName} (${safeCategory})`,
    replyToEmail: rawEmail,
    body: lines.join("\n"),
    botcheck: data.botcheck,
  });
}

export async function submitChatTranscriptReport(
  data: ChatReportSubmission,
): Promise<Web3FormsResult> {
  const rawEmail = data.email.trim();
  const extraNote = sanitizeMultilineText(data.extraNote, 300);
  const subject = "[Chatbot Pizarra IA] Nueva conversación / consulta";

  const recentMessages = data.messages.slice(-MAX_CHAT_MESSAGES_IN_REPORT);
  const formattedHistory = recentMessages
    .map((msg) => {
      const roleLabel = msg.role === "user" ? "Entrenador" : "Asistente";
      const safeTime = sanitizeSingleLine(msg.timestamp, 20) || "--:--";
      const safeText = sanitizeMultilineText(msg.text, 600);
      return `[${safeTime}] [${roleLabel}]: ${safeText}`;
    })
    .join("\n\n");

  const headerLines = [
    "Resumen de conversación del Chatbot de Ayuda — Pizarra Táctica IA",
    "----------------------------------------------------------------",
    `Email de contacto: ${sanitizeSingleLine(rawEmail, 120) || "No proporcionado"}`,
    `Nota adicional del usuario: ${extraNote || "Ninguna"}`,
    `Fecha (ISO): ${new Date().toISOString()}`,
    `Mensajes incluidos: ${recentMessages.length}`,
    "",
    "Historial de la sesión:",
    "",
  ];

  const fullBody = `${headerLines.join("\n")}${formattedHistory}`.slice(
    0,
    MAX_CHAT_REPORT_CHARS,
  );

  return postToWeb3Forms({
    subject,
    fromName: "Chatbot Pizarra Táctica IA",
    replyToEmail: rawEmail,
    body: fullBody,
    botcheck: data.botcheck,
  });
}

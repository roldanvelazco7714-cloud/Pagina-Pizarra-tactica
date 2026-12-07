import { SITE_CONFIG } from "../config/site";
import type {
  ChatReportSubmission,
  FeedbackSubmission,
  Web3FormsResult,
} from "../types/landing";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const REQUEST_TIMEOUT_MS = 12_000;
const MAX_CHAT_MESSAGES_IN_REPORT = 30;
const MAX_CHAT_REPORT_CHARS = 6_000;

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

export function buildMailtoHref(subject: string, body: string): string {
  const params = new URLSearchParams({
    subject,
    body: body.slice(0, 1_800),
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
  const mailtoHref = buildMailtoHref(params.subject, params.body);

  // Honeypot anti-bots: si fue completado automáticamente, descartamos silenciosamente.
  if (params.botcheck) {
    return {
      ok: true,
      message: "Enviado correctamente.",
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

  const trimmedEmail = params.replyToEmail?.trim();
  const payload: Web3FormsPayload = {
    access_key: accessKey,
    subject: params.subject,
    from_name: params.fromName,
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
        ? parsed.message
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
  const coachName = data.name.trim() || "Entrenador anónimo";
  const coachEmail = data.email.trim();
  const cleanComment = data.comment.trim();
  const subject = `[Feedback Pizarra IA] ${data.rating}/5 - ${data.category}`;

  const lines = [
    "Nuevo informe de impresiones y sugerencias — Pizarra Táctica IA",
    "--------------------------------------------------------------",
    `Nombre / Apodo: ${coachName}`,
    `Email de contacto: ${coachEmail || "No proporcionado"}`,
    `Categoría: ${data.category}`,
    `Calificación: ${data.rating} / 5 estrellas`,
    `Fecha (ISO): ${new Date().toISOString()}`,
    "",
    "Comentario / Sugerencia:",
    cleanComment,
  ];

  return postToWeb3Forms({
    subject,
    fromName: `${coachName} (${data.category})`,
    replyToEmail: coachEmail,
    body: lines.join("\n"),
    botcheck: data.botcheck,
  });
}

export async function submitChatTranscriptReport(
  data: ChatReportSubmission,
): Promise<Web3FormsResult> {
  const contactEmail = data.email.trim();
  const extraNote = data.extraNote.trim();
  const subject = "[Chatbot Pizarra IA] Nueva conversación / consulta";

  const recentMessages = data.messages.slice(-MAX_CHAT_MESSAGES_IN_REPORT);
  const formattedHistory = recentMessages
    .map((msg) => {
      const roleLabel = msg.role === "user" ? "Entrenador" : "Asistente";
      return `[${msg.timestamp}] [${roleLabel}]: ${msg.text}`;
    })
    .join("\n\n");

  const headerLines = [
    "Resumen de conversación del Chatbot de Ayuda — Pizarra Táctica IA",
    "----------------------------------------------------------------",
    `Email de contacto: ${contactEmail || "No proporcionado"}`,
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
    replyToEmail: contactEmail,
    body: fullBody,
    botcheck: data.botcheck,
  });
}

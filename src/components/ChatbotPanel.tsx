import { type FormEvent, useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "../config/site";
import { QUICK_QUESTIONS, getAssistantReply } from "../data/chatbotKnowledge";
import {
  getRemainingCooldownSeconds,
  isValidOptionalEmail,
  recordSubmissionTimestamp,
  submitChatTranscriptReport,
} from "../services/web3forms";
import type { ChatMessage } from "../types/landing";
import { CheckIcon, CloseIcon, MailIcon, SendIcon } from "./icons";

const CHAT_REPORT_COOLDOWN_SECONDS = 20;
const CHAT_REPORT_COOLDOWN_KEY = "pizarra_chat_report_last_submit";

interface ChatbotPanelProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

function getCurrentTimeLabel(): string {
  return new Date().toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function ChatbotPanel({ isOpen, onClose }: ChatbotPanelProps) {
  const [messages, setMessages] = useState<readonly ChatMessage[]>(() => [
    {
      id: "welcome-msg",
      role: "assistant",
      text: "¡Hola, profe! Soy el asistente de Pizarra Táctica IA. Elige una pregunta rápida o escríbeme tu duda sobre la app.",
      timestamp: getCurrentTimeLabel(),
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  const [reportEmail, setReportEmail] = useState("");
  const [reportNote, setReportNote] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [isSendingReport, setIsSendingReport] = useState(false);
  const [cooldownLeft, setCooldownLeft] = useState(() =>
    getRemainingCooldownSeconds(CHAT_REPORT_COOLDOWN_KEY, CHAT_REPORT_COOLDOWN_SECONDS),
  );
  const [reportSuccess, setReportSuccess] = useState<string | null>(null);
  const [reportError, setReportError] = useState<{
    readonly message: string;
    readonly mailtoHref?: string;
  } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, reportOpen]);

  useEffect(() => {
    if (cooldownLeft <= 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setCooldownLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, [cooldownLeft]);

  const appendConversationTurn = (userText: string) => {
    const cleanText = userText.trim();
    if (!cleanText) {
      return;
    }
    const time = getCurrentTimeLabel();
    const userMessage: ChatMessage = {
      id: createMessageId("user"),
      role: "user",
      text: cleanText,
      timestamp: time,
    };
    const reply = getAssistantReply(cleanText);
    const assistantMessage: ChatMessage = {
      id: createMessageId("bot"),
      role: "assistant",
      text: reply.text,
      timestamp: getCurrentTimeLabel(),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setReportSuccess(null);
    setReportError(null);
  };

  const handleSendQuery = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!inputValue.trim()) {
      return;
    }
    appendConversationTurn(inputValue);
    setInputValue("");
    inputRef.current?.focus();
  };

  const handleSendReport = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSendingReport || cooldownLeft > 0) {
      return;
    }

    if (!isValidOptionalEmail(reportEmail)) {
      setReportError({
        message:
          "El email ingresado no tiene un formato válido. Corrígelo o déjalo vacío.",
      });
      return;
    }

    const hasUserMessage = messages.some((msg) => msg.role === "user");
    if (!hasUserMessage && !reportNote.trim()) {
      setReportError({
        message:
          "Haz primero una pregunta en el chat o escribe una nota breve para enviar al equipo.",
      });
      return;
    }

    setIsSendingReport(true);
    setReportError(null);
    setReportSuccess(null);

    const result = await submitChatTranscriptReport({
      email: reportEmail,
      extraNote: reportNote,
      messages,
      botcheck,
    });

    setIsSendingReport(false);

    if (result.ok) {
      setReportSuccess(
        `¡Resumen enviado a ${SITE_CONFIG.contactEmail}! Nuestro equipo revisará tu consulta.`,
      );
      setReportNote("");
      setReportOpen(false);
      recordSubmissionTimestamp(CHAT_REPORT_COOLDOWN_KEY);
      setCooldownLeft(CHAT_REPORT_COOLDOWN_SECONDS);
      return;
    }

    setReportError({
      message: result.message,
      mailtoHref: result.mailtoHref,
    });
  };

  return (
    <section
      id="chatbot-dialog"
      role="dialog"
      aria-label="Asistente de ayuda de Pizarra Táctica IA"
      hidden={!isOpen}
      className={
        isOpen
          ? "fixed right-4 bottom-20 z-50 flex max-h-[calc(100dvh-6.5rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0F172A] shadow-2xl shadow-black/70 sm:right-6 sm:bottom-24"
          : "hidden"
      }
    >
      {/* Cabecera */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0B1120] px-4 py-3">
        <div>
          <h2 className="text-sm font-bold text-white">Asistente Pizarra Táctica IA</h2>
          <p className="text-xs text-emerald-400">Respuestas instantáneas · Ayuda 24/7</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana del asistente"
          className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Preguntas rápidas */}
      <div className="border-b border-slate-800/80 bg-[#0D1526] px-3 py-2.5">
        <p className="mb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Preguntas rápidas
        </p>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_QUESTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => appendConversationTurn(item.query)}
              className="min-h-[36px] touch-manipulation rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-left text-xs font-medium text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Historial de mensajes */}
      <div
        aria-live="polite"
        className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm"
      >
        {messages.map((message) => {
          const isUser = message.role === "user";
          return (
            <div
              key={message.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                  isUser
                    ? "bg-emerald-500 font-medium text-[#031510]"
                    : "border border-slate-800 bg-[#0B1120] text-slate-200"
                }`}
              >
                {message.text}
              </div>
              <span className="mt-1 px-1 text-[11px] text-slate-400">
                {isUser ? "Tú" : "Asistente"} · {message.timestamp}
              </span>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Informe de conversación al equipo */}
      <div className="border-t border-slate-800 bg-[#0D1526] px-3 py-2.5">
        {reportSuccess && (
          <div
            role="status"
            className="mb-2 flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-2.5 text-xs text-emerald-200"
          >
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>{reportSuccess}</span>
          </div>
        )}

        {reportError && (
          <div
            role="alert"
            className="mb-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-xs text-amber-100"
          >
            <p>{reportError.message}</p>
            {reportError.mailtoHref && (
              <a
                href={reportError.mailtoHref}
                className="mt-2 inline-flex min-h-[36px] touch-manipulation items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-400/15 px-2.5 py-1 font-semibold text-amber-100 hover:bg-amber-400/25"
              >
                <MailIcon className="h-3.5 w-3.5" />
                <span>Enviar por correo</span>
              </a>
            )}
          </div>
        )}

        {!reportOpen ? (
          <button
            type="button"
            onClick={() => {
              setReportOpen(true);
              setReportError(null);
            }}
            className="inline-flex min-h-[40px] w-full touch-manipulation items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-500/50 hover:bg-slate-800"
          >
            <MailIcon className="h-4 w-4" />
            <span>Enviar mi consulta o resumen al equipo</span>
          </button>
        ) : (
          <form onSubmit={handleSendReport} className="space-y-2 rounded-xl border border-slate-800 bg-[#0B1120] p-2.5">
            <input
              type="checkbox"
              name="botcheck"
              autoComplete="off"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              tabIndex={-1}
              aria-hidden="true"
              className="sr-only"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-200">
                Enviar resumen a {SITE_CONFIG.contactEmail}
              </span>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="text-xs text-slate-400 underline hover:text-white"
              >
                Cancelar
              </button>
            </div>
            <input
              type="email"
              value={reportEmail}
              onChange={(e) => setReportEmail(e.target.value)}
              placeholder="Tu email (opcional, para responderte)"
              aria-label="Tu email opcional para responderte"
              className="min-h-[40px] w-full rounded-lg border border-slate-700 bg-[#0F172A] px-2.5 py-1.5 text-xs text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
            />
            <input
              type="text"
              value={reportNote}
              onChange={(e) => setReportNote(e.target.value)}
              placeholder="Nota adicional breve (opcional)"
              aria-label="Nota adicional breve opcional"
              maxLength={300}
              className="min-h-[40px] w-full rounded-lg border border-slate-700 bg-[#0F172A] px-2.5 py-1.5 text-xs text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSendingReport || cooldownLeft > 0}
              className="inline-flex min-h-[40px] w-full touch-manipulation items-center justify-center rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-[#031510] transition-colors hover:bg-emerald-400 disabled:opacity-60"
            >
              {isSendingReport
                ? "Enviando resumen..."
                : cooldownLeft > 0
                  ? `Espera (${cooldownLeft}s)`
                  : "Confirmar y enviar al equipo"}
            </button>
          </form>
        )}
      </div>

      {/* Entrada de texto */}
      <form
        onSubmit={handleSendQuery}
        className="flex items-center gap-2 border-t border-slate-800 bg-[#0B1120] p-3"
      >
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Escribe tu duda aquí..."
          aria-label="Escribe tu pregunta para el asistente"
          maxLength={280}
          className="min-h-[44px] flex-1 rounded-xl border border-slate-700 bg-[#0F172A] px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Enviar mensaje"
          className="inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-xl bg-emerald-500 text-[#031510] transition-colors hover:bg-emerald-400"
        >
          <SendIcon className="h-5 w-5" />
        </button>
      </form>
    </section>
  );
}

import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "../config/site";
import { FOOTBALL_CATEGORIES } from "../data/landingContent";
import {
  getRemainingCooldownSeconds,
  isValidOptionalEmail,
  recordSubmissionTimestamp,
  submitFeedbackReport,
} from "../services/web3forms";
import type { FootballCategory } from "../types/landing";
import { CheckIcon, MailIcon, StarIcon } from "./icons";

const MIN_COMMENT_LENGTH = 8;
const MAX_COMMENT_LENGTH = 1500;
const COOLDOWN_SECONDS = 20;
const MIN_HUMAN_FILL_MS = 2_000;
const FEEDBACK_COOLDOWN_KEY = "pizarra_feedback_last_submit";

export function FeedbackSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<FootballCategory>("Fútbol Infantil");
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldownLeft, setCooldownLeft] = useState(() =>
    getRemainingCooldownSeconds(FEEDBACK_COOLDOWN_KEY, COOLDOWN_SECONDS),
  );
  const mountedAtRef = useRef<number>(Date.now());
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorState, setErrorState] = useState<{
    readonly message: string;
    readonly mailtoHref?: string;
  } | null>(null);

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

  const handleStarKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentStar: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      setRating(Math.min(5, currentStar + 1));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setRating(Math.max(1, currentStar - 1));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || cooldownLeft > 0) {
      return;
    }

    if (!isValidOptionalEmail(email)) {
      setErrorState({
        message:
          "El email ingresado no tiene un formato válido. Corrígelo o déjalo vacío.",
      });
      setStatusMessage(null);
      return;
    }

    const trimmedComment = comment.trim();
    if (trimmedComment.length < MIN_COMMENT_LENGTH) {
      setErrorState({
        message: `Cuéntanos un poco más en tu comentario (mínimo ${MIN_COMMENT_LENGTH} caracteres).`,
      });
      setStatusMessage(null);
      return;
    }

    setIsSubmitting(true);
    setErrorState(null);
    setStatusMessage(null);

    const isTooFastBot = Date.now() - mountedAtRef.current < MIN_HUMAN_FILL_MS;
    const result = await submitFeedbackReport({
      name,
      email,
      category,
      rating,
      comment: trimmedComment,
      botcheck: botcheck || isTooFastBot,
    });

    setIsSubmitting(false);

    if (result.ok) {
      setStatusMessage(
        `${result.message} El informe se envió al equipo (${SITE_CONFIG.contactEmail}).`,
      );
      setComment("");
      setName("");
      setEmail("");
      setRating(5);
      recordSubmissionTimestamp(FEEDBACK_COOLDOWN_KEY);
      setCooldownLeft(COOLDOWN_SECONDS);
      return;
    }

    setErrorState({
      message: result.message,
      mailtoHref: result.mailtoHref,
    });
  };

  return (
    <section
      id="feedback"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0D1526] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-wider text-emerald-400 uppercase">
            Tu opinión guía la evolución
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Impresiones y consejos de entrenadores
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            ¿Probaste la pizarra? Cuéntanos qué te sirvió más y qué función deberíamos sumar primero.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 shadow-xl sm:p-8"
        >
          {/* Campo honeypot anti-bots oculto para usuarios reales */}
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

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="feedback-name"
                className="block text-sm font-medium text-slate-200"
              >
                Nombre o apodo <span className="text-slate-400">(opcional)</span>
              </label>
              <input
                id="feedback-name"
                type="text"
                name="name"
                autoComplete="name"
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Profe Martín"
                className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="feedback-email"
                className="block text-sm font-medium text-slate-200"
              >
                Email <span className="text-slate-400">(opcional, si deseas respuesta)</span>
              </label>
              <input
                id="feedback-email"
                type="email"
                name="email"
                autoComplete="email"
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="feedback-category"
                className="block text-sm font-medium text-slate-200"
              >
                Categoría
              </label>
              <select
                id="feedback-category"
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as FootballCategory)}
                className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
              >
                {FOOTBALL_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className="block text-sm font-medium text-slate-200">
                Calificación rápida
              </legend>
              <div className="mt-2 flex items-center gap-1" role="radiogroup" aria-label="Calificación de 1 a 5 estrellas">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = star <= rating;
                  const isSelected = star === rating;
                  return (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={`${star} ${star === 1 ? "estrella" : "estrellas"}`}
                      onClick={() => setRating(star)}
                      onKeyDown={(e) => handleStarKeyDown(e, star)}
                      className={`inline-flex min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-lg transition-colors hover:bg-slate-800 ${
                        isFilled ? "text-amber-400" : "text-slate-500"
                      }`}
                    >
                      <StarIcon className="h-6 w-6" filled={isFilled} />
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-semibold text-slate-300">
                  {rating} / 5
                </span>
              </div>
            </fieldset>
          </div>

          <div className="mt-5">
            <label
              htmlFor="feedback-comment"
              className="block text-sm font-medium text-slate-200"
            >
              ¿Qué te gustó más o qué función te gustaría que agreguemos?{" "}
              <span className="text-emerald-400">*</span>
            </label>
            <textarea
              id="feedback-comment"
              name="comment"
              required
              rows={4}
              maxLength={MAX_COMMENT_LENGTH}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Ej: Me resultó muy útil invertir el campo en un clic. Me gustaría sumar conos o mini arcos extra para fútbol infantil..."
              className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0B1120] px-3.5 py-3 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
            />
            <div className="mt-1.5 flex items-center justify-between text-xs text-slate-400">
              <span>Mínimo {MIN_COMMENT_LENGTH} caracteres</span>
              <span>
                {comment.length} / {MAX_COMMENT_LENGTH}
              </span>
            </div>
          </div>

          {statusMessage && (
            <div
              role="status"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200"
            >
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <p>{statusMessage}</p>
            </div>
          )}

          {errorState && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100"
            >
              <p>{errorState.message}</p>
              {errorState.mailtoHref && (
                <a
                  href={errorState.mailtoHref}
                  className="mt-3 inline-flex min-h-[44px] touch-manipulation items-center gap-2 rounded-lg border border-amber-400/50 bg-amber-400/15 px-3.5 py-2 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-400/25"
                >
                  <MailIcon className="h-4 w-4" />
                  <span>Enviar por correo directo a {SITE_CONFIG.contactEmail}</span>
                </a>
              )}
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-400">
              Los informes llegan directo al correo del proyecto ({SITE_CONFIG.contactEmail}).
            </p>
            <button
              type="submit"
              disabled={isSubmitting || cooldownLeft > 0}
              className="inline-flex min-h-[48px] touch-manipulation items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-base font-semibold text-[#031510] transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Enviando sugerencia..."
                : cooldownLeft > 0
                  ? `Enviado (${cooldownLeft}s)`
                  : "Enviar sugerencia"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

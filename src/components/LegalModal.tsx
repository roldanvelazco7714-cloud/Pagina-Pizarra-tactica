import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  LEGAL_DOCUMENTS,
  LEGAL_OPERATOR,
  getLegalDocumentById,
} from "../data/legalDocuments";
import { isValidOptionalEmail } from "../services/web3forms";
import type { LegalDocumentId } from "../types/landing";
import { CheckIcon, CloseIcon, MailIcon } from "./icons";

interface LegalModalProps {
  readonly activeDocId: LegalDocumentId | null;
  readonly onSelectDoc: (id: LegalDocumentId) => void;
  readonly onClose: () => void;
}

const ARREPENTIMIENTO_SUBJECT =
  "Solicitud de Arrepentimiento - Pizarra Táctica IA";

function buildArrepentimientoMailto(email: string, orderId: string): string {
  const cleanEmail = email.trim();
  const cleanOrder = orderId.trim();
  const bodyLines = [
    "Hola equipo de Pizarra Táctica IA,",
    "",
    "Solicito ejercer mi derecho de revocación (Botón de Arrepentimiento — Art. 34 Ley 24.240 / Res. SCI 424/2020) dentro de los 10 días corridos desde mi suscripción al Plan Pro.",
    "",
    `Email de compra: ${cleanEmail || "[Completar email de compra]"}`,
    `Número de orden / recibo de Paddle (opcional): ${cleanOrder || "No especificado"}`,
    `Fecha de solicitud: ${new Date().toISOString().slice(0, 10)}`,
    "",
    "Quedo a la espera del código de identificación de trámite dentro de las 24 horas.",
  ];

  const encodedSubject = encodeURIComponent(ARREPENTIMIENTO_SUBJECT);
  const encodedBody = encodeURIComponent(bodyLines.join("\n"));
  return `mailto:${LEGAL_OPERATOR.contactEmail}?subject=${encodedSubject}&body=${encodedBody}`;
}

export function LegalModal({
  activeDocId,
  onSelectDoc,
  onClose,
}: LegalModalProps) {
  const [purchaseEmail, setPurchaseEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const contentContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeDocId) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDocId, onClose]);

  useEffect(() => {
    if (activeDocId) {
      contentContainerRef.current?.scrollTo({ top: 0 });
      setFormError(null);
    }
  }, [activeDocId]);

  if (!activeDocId) {
    return null;
  }

  const activeDoc = getLegalDocumentById(activeDocId);
  const directMailtoHref = buildArrepentimientoMailto(purchaseEmail, orderNumber);

  const handleArrepentimientoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = purchaseEmail.trim();

    if (!trimmedEmail || !isValidOptionalEmail(trimmedEmail)) {
      setFormError("Ingresa un correo electrónico de compra válido para continuar.");
      setSubmittedMailto(null);
      return;
    }

    const mailtoUrl = buildArrepentimientoMailto(trimmedEmail, orderNumber);
    setFormError(null);
    setSubmittedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0F172A] shadow-2xl"
      >
        {/* Encabezado del modal */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0B1120] px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              Información legal · {LEGAL_OPERATOR.productName}
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1 text-lg font-bold text-white sm:text-xl"
            >
              {activeDoc.title}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Última actualización: {activeDoc.updatedAt} · Titular:{" "}
              {LEGAL_OPERATOR.operatorName}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana legal"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 touch-manipulation items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Navegación rápida entre los 4 apartados legales */}
        <div className="border-b border-slate-800 bg-[#0D1526] px-4 py-2.5 sm:px-6">
          <div
            role="tablist"
            aria-label="Documentos legales disponibles"
            className="flex flex-wrap gap-1.5"
          >
            {LEGAL_DOCUMENTS.map((doc) => {
              const isSelected = doc.id === activeDoc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectDoc(doc.id)}
                  className={`inline-flex min-h-[44px] touch-manipulation items-center rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-emerald-500 text-[#031510]"
                      : "border border-slate-700/80 bg-slate-900/90 text-slate-200 hover:border-emerald-500/50 hover:text-white"
                  }`}
                >
                  {doc.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Contenido scrollable */}
        <div
          ref={contentContainerRef}
          className="flex-1 space-y-6 overflow-y-auto px-4 py-5 text-sm leading-relaxed text-slate-300 sm:px-6 sm:py-6"
        >
          <p className="rounded-xl border border-slate-800 bg-[#0B1120] p-4 text-sm text-slate-200">
            {activeDoc.subtitle}
          </p>

          {activeDoc.sections.map((section) => (
            <section key={section.heading} className="space-y-2.5">
              <h3 className="text-base font-bold text-white">{section.heading}</h3>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-slate-300">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          {/* Acción directa para Botón de Arrepentimiento */}
          {activeDoc.id === "arrepentimiento" && (
            <div className="rounded-2xl border border-emerald-500/40 bg-[#0B1120] p-4 sm:p-5">
              <h3 className="text-base font-bold text-white">
                Iniciar solicitud de arrepentimiento
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Al enviar este formulario se abrirá tu aplicación de correo con los datos
                precompletados dirigidos a{" "}
                <span className="font-semibold text-emerald-300">
                  {LEGAL_OPERATOR.contactEmail}
                </span>
                .
              </p>

              <form onSubmit={handleArrepentimientoSubmit} noValidate className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="arrepentimiento-email"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Email de compra <span className="text-emerald-400">*</span>
                  </label>
                  <input
                    id="arrepentimiento-email"
                    type="email"
                    name="purchaseEmail"
                    required
                    autoComplete="email"
                    maxLength={120}
                    value={purchaseEmail}
                    onChange={(event) => setPurchaseEmail(event.target.value)}
                    placeholder="tuemail@ejemplo.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#0F172A] px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="arrepentimiento-order"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Número de orden o recibo de Paddle{" "}
                    <span className="text-slate-400">(opcional)</span>
                  </label>
                  <input
                    id="arrepentimiento-order"
                    type="text"
                    name="orderNumber"
                    maxLength={80}
                    value={orderNumber}
                    onChange={(event) => setOrderNumber(event.target.value)}
                    placeholder="Ej: txn_01... o número de factura"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#0F172A] px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-100"
                  >
                    {formError}
                  </p>
                )}

                {submittedMailto && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs text-emerald-100"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <div className="space-y-1">
                      <p className="font-semibold text-emerald-300">
                        Solicitud preparada correctamente
                      </p>
                      <p>
                        Confirma el envío desde tu correo hacia{" "}
                        <strong>{LEGAL_OPERATOR.contactEmail}</strong>. Dentro de las{" "}
                        <strong>24 horas</strong> recibirás tu código de identificación de
                        trámite y la confirmación del reembolso íntegro.
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] touch-manipulation items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#031510] transition-colors hover:bg-emerald-400"
                  >
                    <MailIcon className="h-4 w-4" />
                    <span>Enviar solicitud de arrepentimiento</span>
                  </button>

                  <a
                    href={directMailtoHref}
                    className="inline-flex min-h-[44px] touch-manipulation items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-white"
                  >
                    Abrir correo directo
                  </a>
                </div>
              </form>
            </div>
          )}

          {/* Pie informativo del titular */}
          <div className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-4 text-xs text-slate-400">
            <p>
              <strong className="text-slate-200">Titular / Operador:</strong>{" "}
              {LEGAL_OPERATOR.operatorName} · {LEGAL_OPERATOR.jurisdiction}
            </p>
            <p className="mt-1">
              <strong className="text-slate-200">Soporte y consultas:</strong>{" "}
              <a
                href={`mailto:${LEGAL_OPERATOR.contactEmail}`}
                className="text-emerald-400 underline hover:text-emerald-300"
              >
                {LEGAL_OPERATOR.contactEmail}
              </a>{" "}
              · <strong className="text-slate-200">Pagos:</strong>{" "}
              {LEGAL_OPERATOR.paymentProcessor}
            </p>
          </div>
        </div>

        {/* Pie del modal */}
        <div className="flex items-center justify-end border-t border-slate-800 bg-[#0B1120] px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] touch-manipulation items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-white"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

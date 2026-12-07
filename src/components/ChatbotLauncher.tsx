import { Suspense, lazy, useRef, useState } from "react";
import { ChatBubbleIcon, CloseIcon } from "./icons";

const LazyChatbotPanel = lazy(() => import("./ChatbotPanel"));

function ChatbotLoadingFallback() {
  return (
    <div
      role="status"
      aria-label="Cargando asistente de ayuda"
      className="fixed right-4 bottom-20 z-50 flex h-[420px] w-[calc(100vw-2rem)] max-w-sm flex-col justify-between rounded-2xl border border-slate-700 bg-[#0F172A] p-4 shadow-2xl sm:right-6 sm:bottom-24"
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="h-5 w-40 animate-pulse rounded bg-slate-800" />
        <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-800" />
      </div>
      <div className="space-y-3 py-4">
        <div className="h-14 w-4/5 animate-pulse rounded-xl bg-slate-800" />
        <div className="h-10 w-3/5 animate-pulse rounded-xl bg-slate-800" />
      </div>
      <div className="h-11 w-full animate-pulse rounded-xl bg-slate-800" />
    </div>
  );
}

export function ChatbotLauncher() {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const launcherButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleToggle = () => {
    if (!hasLoaded) {
      setHasLoaded(true);
    }
    setIsOpen((prev) => !prev);
  };

  const handleClose = () => {
    setIsOpen(false);
    launcherButtonRef.current?.focus();
  };

  const handleWarmup = () => {
    void import("./ChatbotPanel");
  };

  return (
    <>
      {hasLoaded && (
        <Suspense fallback={isOpen ? <ChatbotLoadingFallback /> : null}>
          <LazyChatbotPanel isOpen={isOpen} onClose={handleClose} />
        </Suspense>
      )}

      <button
        ref={launcherButtonRef}
        type="button"
        onClick={handleToggle}
        onPointerEnter={handleWarmup}
        onFocus={handleWarmup}
        aria-expanded={isOpen}
        aria-controls="chatbot-dialog"
        aria-label={isOpen ? "Cerrar asistente de ayuda" : "Abrir asistente de ayuda"}
        className="fixed right-4 bottom-4 z-50 inline-flex min-h-[52px] min-w-[52px] touch-manipulation items-center justify-center gap-2 rounded-full bg-emerald-500 px-4 text-[#031510] shadow-xl shadow-black/50 transition-transform hover:scale-[1.03] hover:bg-emerald-400 sm:right-6 sm:bottom-6"
      >
        {isOpen ? (
          <CloseIcon className="h-6 w-6" />
        ) : (
          <>
            <ChatBubbleIcon className="h-6 w-6" />
            <span className="hidden text-sm font-bold sm:inline">Ayuda</span>
          </>
        )}
      </button>
    </>
  );
}

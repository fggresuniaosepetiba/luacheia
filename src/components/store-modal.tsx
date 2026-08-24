"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";

type StoreModalContextValue = {
  openStoreModal: () => void;
};

const StoreModalContext = createContext<StoreModalContextValue | null>(null);

export function useStoreCta() {
  const ctx = useContext(StoreModalContext);
  if (!ctx) {
    throw new Error("useStoreCta deve ser usado dentro de StoreModalProvider");
  }
  return ctx.openStoreModal;
}

export function StoreCtaButton({
  children,
  variant = "gold",
  className = "",
}: {
  children: ReactNode;
  variant?: "gold" | "outlineLight" | "navySolid";
  className?: string;
}) {
  const open = useStoreCta();
  const variants: Record<string, string> = {
    gold:
      "bg-gradient-to-b from-gold-300 to-gold-500 text-navy-900 shadow-[0_10px_30px_-10px_rgba(216,164,66,0.55)] hover:from-gold-200 hover:to-gold-400 hover:shadow-[0_14px_38px_-10px_rgba(216,164,66,0.7)] active:translate-y-px",
    outlineLight:
      "border border-white/25 text-white hover:border-gold-300/70 hover:text-gold-200 hover:bg-white/5",
    navySolid:
      "bg-navy-800 text-white hover:bg-navy-700 shadow-[0_12px_30px_-12px_rgba(11,11,32,0.6)]",
  };
  return (
    <button
      type="button"
      onClick={open}
      aria-haspopup="dialog"
      className={`inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export function StoreModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const openStoreModal = useCallback(() => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previouslyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previouslyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <StoreModalContext.Provider value={{ openStoreModal }}>
      {children}
      {open ? (
        <div
          className="modal-backdrop fixed inset-0 z-[90] flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="loja-modal-titulo"
            aria-describedby="loja-modal-descricao"
            className="modal-panel relative w-full max-w-md overflow-hidden rounded-[1.75rem] border border-gold-400/20 bg-gradient-to-b from-navy-700 to-navy-900 px-6 py-12 text-center shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] sm:px-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold-400/15 blur-3xl"
            />
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Fechar aviso"
              className="absolute right-4 top-4 grid size-9 cursor-pointer place-items-center rounded-full border border-white/10 text-white/60 transition-colors duration-200 hover:border-gold-300/50 hover:text-gold-300"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div
              aria-hidden="true"
              className="animate-float-slow relative mx-auto mb-8 size-24"
            >
              <div className="size-24 rounded-full bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 shadow-[0_0_60px_-8px_rgba(229,188,95,0.55)]" />
              <div className="absolute -right-3 -top-3 size-[5.25rem] rounded-full bg-navy-800" />
            </div>

            <p className="mb-3 inline-block rounded-full border border-gold-400/30 px-4 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-gold-300">
              Loja online · Em breve
            </p>
            <h2
              id="loja-modal-titulo"
              className="font-display text-3xl leading-snug text-white"
            >
              Estamos preparando
              <span className="block italic text-gold-300">
                algo especial.
              </span>
            </h2>
            <p
              id="loja-modal-descricao"
              className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-white/65"
            >
              Em breve você poderá encontrar a Lua Cheia também online. Por
              enquanto, visite nossa loja física no Rio de Janeiro e acompanhe
              tudo pelo Instagram.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={close}
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-b from-gold-300 to-gold-500 px-8 py-3.5 text-sm font-semibold text-navy-900 transition-all duration-300 hover:from-gold-200 hover:to-gold-400"
              >
                Voltar ao site
              </button>
              <Link
                href="https://www.instagram.com/luacheia.artigosreligiosos"
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55 underline-offset-4 transition-colors duration-200 hover:text-gold-300 hover:underline"
              >
                Conhecer nosso Instagram
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </StoreModalContext.Provider>
  );
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { STR } from "@/lib/sapar/data";
import type { Lang, TranslationStrings } from "@/lib/sapar/types";

interface SaparContextValue {
  lang: Lang;
  toggleLang: () => void;
  translation: TranslationStrings;
  flash: (message: string) => void;
}

const SaparContext = createContext<SaparContextValue | null>(null);

export function useSapar() {
  const context = useContext(SaparContext);

  if (!context) {
    throw new Error("useSapar must be used within SaparProvider");
  }

  return context;
}

interface SaparProviderProps {
  children: ReactNode;
}

export function SaparProvider({ children }: SaparProviderProps) {
  const [lang, setLang] = useState<Lang>("ru");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toggleLang = useCallback(() => {
    setLang((current) => (current === "ru" ? "kz" : "ru"));
  }, []);

  const flash = useCallback((message: string) => {
    setToast(message);

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2100);
  }, []);

  const value = useMemo(
    () => ({
      lang,
      toggleLang,
      translation: STR[lang],
      flash,
    }),
    [flash, lang, toggleLang],
  );

  return (
    <SaparContext.Provider value={value}>
      {children}
      {toast && (
        <div
          style={{
            position: "fixed",
            left: "50%",
            bottom: 32,
            transform: "translateX(-50%)",
            background: "var(--ink)",
            color: "#fff",
            padding: "14px 22px",
            borderRadius: 14,
            fontSize: 15,
            fontWeight: 550,
            zIndex: 100,
            boxShadow: "0 16px 40px -10px rgba(0,0,0,0.4)",
            animation: "ddIn .22s ease",
          }}
        >
          {toast}
        </div>
      )}
    </SaparContext.Provider>
  );
}

"use client";

import type { TranslationStrings } from "@/lib/sapar/types";
import { Ic } from "@/components/sapar/ui";

interface AppHeaderProps {
  translation: TranslationStrings;
  toggleLang: () => void;
}

export function AppHeader({ translation, toggleLang }: AppHeaderProps) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: `max(52px, calc(env(safe-area-inset-top) + 12px)) 18px 12px`,
        background: "var(--app-bg)",
        position: "sticky",
        top: 0,
        zIndex: 5,
      }}
    >
      <div
        className="sap-logo"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          fontSize: 21,
          color: "var(--ink)",
        }}
      >
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: 9,
            background: "var(--blue)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ic.car s={19} c="#fff" w={1.9} />
        </span>
        SAPAR
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div
          className="tap"
          onClick={toggleLang}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              toggleLang();
            }
          }}
          aria-label="language"
          style={{
            display: "flex",
            alignItems: "center",
            background: "var(--card)",
            borderRadius: 999,
            padding: 3,
            boxShadow: "inset 0 0 0 1.5px var(--border)",
            fontSize: 12.5,
            fontWeight: 700,
          }}
        >
          {["RU", "KZ"].map((code) => (
            <span
              key={code}
              style={{
                padding: "5px 10px",
                borderRadius: 999,
                background:
                  translation.code === code ? "var(--ink)" : "transparent",
                color: translation.code === code ? "#fff" : "var(--muted)",
                transition: "all .18s",
              }}
            >
              {code}
            </span>
          ))}
        </div>
        <div
          className="tap"
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: "var(--card)",
            boxShadow: "inset 0 0 0 1.5px var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--ink-2)",
          }}
        >
          <Ic.user s={20} />
        </div>
      </div>
    </header>
  );
}

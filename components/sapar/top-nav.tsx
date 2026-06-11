"use client";

import Link from "next/link";
import { Ic } from "@/components/sapar/ui";
import { useSapar } from "@/components/sapar/sapar-provider";
import type { TranslationStrings } from "@/lib/sapar/types";

interface TopNavProps {
  onCreate: () => void;
}

export function TopNav({ onCreate }: TopNavProps) {
  const { lang, toggleLang, translation } = useSapar();

  return (
    <TopNavView
      translation={translation}
      lang={lang}
      toggleLang={toggleLang}
      onCreate={onCreate}
    />
  );
}

interface TopNavViewProps {
  translation: TranslationStrings;
  lang: "ru" | "kz";
  toggleLang: () => void;
  onCreate: () => void;
}

export function TopNavView({
  translation,
  lang,
  toggleLang,
  onCreate,
}: TopNavViewProps) {
  return (
    <div className="topnav">
      <div className="wrap topnav-in">
        <Link
          href="/"
          className="sap-logo tap"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 22,
            color: "var(--ink)",
          }}
        >
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: "var(--blue)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ic.car s={21} c="#fff" w={1.9} />
          </span>
          SAPAR
        </Link>
        <nav className="nav-links">
          <a href="#how">{translation.howTitle}</a>
          <a href="#safe">{translation.safeTitle}</a>
          <a href="#dir">{translation.dirTitle}</a>
        </nav>
        <div className="nav-right">
          <div
            className="lang"
            onClick={toggleLang}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                toggleLang();
              }
            }}
            aria-label="language"
          >
            {["RU", "KZ"].map((code) => (
              <span
                key={code}
                className={translation.code === code ? "on" : ""}
              >
                {code}
              </span>
            ))}
          </div>
          <button type="button" className="btn btn-outline btn-sm">
            {lang === "ru" ? "Войти" : "Кіру"}
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onCreate}
          >
            <Ic.plus s={17} c="#fff" />{" "}
            <span className="nav-cta-text">{translation.driverCtaBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

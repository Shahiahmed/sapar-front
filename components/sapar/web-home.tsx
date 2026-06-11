"use client";

import { DIRECTIONS, CITIES } from "@/lib/sapar/data";
import type { Direction, Lang, SearchState, TripMode } from "@/lib/sapar/types";
import { SearchBar, type SearchBarProps } from "@/components/sapar/search-bar";
import { Ic } from "@/components/sapar/ui";
import type { TranslationStrings } from "@/lib/sapar/types";

interface HeroProps extends SearchBarProps {
  lang: Lang;
}

function Hero(props: HeroProps) {
  const { translation, lang } = props;

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid var(--border-2)",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(900px 500px at 80% -10%, #EAF0FA 0%, transparent 60%), radial-gradient(700px 500px at 0% 120%, #EEF4EF 0%, transparent 55%)",
        }}
      />
      <div className="wrap" style={{ position: "relative", padding: "60px 28px 56px" }}>
        <div style={{ maxWidth: 720 }}>
          <div className="eyebrow reveal">
            {lang === "ru"
              ? "Поездки и посылки по Казахстану"
              : "Қазақстан бойынша сапар мен сәлемдеме"}
          </div>
          <h1
            className="reveal"
            style={{
              fontSize: 50,
              lineHeight: 1.05,
              fontWeight: 700,
              margin: "14px 0 16px",
              textWrap: "balance",
            }}
          >
            {translation.heroLine1}{" "}
            <span style={{ color: "var(--blue)" }}>{translation.heroLine2}</span>
          </h1>
          <p
            className="reveal"
            style={{
              fontSize: 18,
              color: "var(--muted)",
              lineHeight: 1.55,
              margin: 0,
              maxWidth: 560,
              textWrap: "pretty",
            }}
          >
            {translation.heroSub}
          </p>
        </div>
        <div
          className="reveal"
          style={{ marginTop: 32, animationDelay: ".06s" }}
        >
          <SearchBar {...props} />
        </div>
        <div
          className="reveal"
          style={{
            marginTop: 22,
            display: "flex",
            gap: 26,
            flexWrap: "wrap",
            animationDelay: ".12s",
          }}
        >
          {[
            {
              icon: (
                <span
                  className="verified"
                  style={{ padding: "3px 9px 3px 6px", fontSize: 13 }}
                >
                  <span className="tick">
                    <Ic.check s={10} c="#fff" w={3} />
                  </span>
                  {translation.verified}
                </span>
              ),
            },
            {
              icon: (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--ink-2)",
                  }}
                >
                  <Ic.star s={16} c="var(--gold)" /> 4.9 ·{" "}
                  {lang === "ru" ? "12 400 отзывов" : "12 400 пікір"}
                </span>
              ),
            },
            {
              icon: (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--green-ink)",
                  }}
                >
                  <span
                    className="kaspi-glyph"
                    style={{
                      width: 19,
                      height: 19,
                      fontSize: 12,
                      background: "var(--green)",
                    }}
                  >
                    ₸
                  </span>{" "}
                  {translation.trustPay.replace("\n", " ")}
                </span>
              ),
            },
          ].map((item, index) => (
            <div key={index}>{item.icon}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustRow({ translation }: { translation: TranslationStrings }) {
  const items = [
    {
      big: "50 000+",
      subtitle:
        translation.code === "RU" ? "поездок в месяц" : "айына сапар",
    },
    {
      big: "4.9 ★",
      subtitle:
        translation.code === "RU" ? "средний рейтинг" : "орташа рейтинг",
    },
    {
      big: "100%",
      subtitle:
        translation.code === "RU" ? "оплата под защитой" : "төлем қорғауда",
    },
    {
      big: "20+",
      subtitle:
        translation.code === "RU"
          ? "городов Казахстана"
          : "Қазақстан қаласы",
    },
  ];

  return (
    <div className="wrap" style={{ marginTop: -32, position: "relative", zIndex: 2 }}>
      <div
        className="card g-stats"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          padding: "22px 8px",
        }}
      >
        {items.map((item, index) => (
          <div
            key={item.big}
            style={{
              textAlign: "center",
              borderRight:
                index < 3 ? "1px solid var(--border-2)" : "none",
              padding: "4px 12px",
            }}
          >
            <div
              className="num"
              style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}
            >
              {item.big}
            </div>
            <div style={{ fontSize: 13.5, color: "var(--muted)", marginTop: 3 }}>
              {item.subtitle}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HowItWorks({ translation }: { translation: TranslationStrings }) {
  const steps = [
    {
      number: 1,
      title: translation.how1t,
      description: translation.how1d,
      icon: <Ic.search s={24} c="var(--blue)" />,
    },
    {
      number: 2,
      title: translation.how2t,
      description: translation.how2d,
      icon: (
        <span className="kaspi-glyph" style={{ width: 26, height: 26, fontSize: 16 }}>
          ₸
        </span>
      ),
    },
    {
      number: 3,
      title: translation.how3t,
      description: translation.how3d,
      icon: <Ic.car s={24} c="var(--blue)" />,
    },
  ];

  return (
    <section id="how" className="sec">
      <div className="wrap">
        <div className="eyebrow">
          {translation.code === "RU" ? "Просто" : "Қарапайым"}
        </div>
        <h2 className="sec-title" style={{ marginTop: 10 }}>
          {translation.howTitle}
        </h2>
        <div
          className="g3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
            marginTop: 36,
          }}
        >
          {steps.map((step) => (
            <div key={step.number} className="card" style={{ padding: 26 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: "var(--blue-50)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {step.icon}
                </div>
                <span
                  className="num"
                  style={{
                    fontSize: 40,
                    fontWeight: 800,
                    color: "var(--border)",
                  }}
                >
                  {"0" + step.number}
                </span>
              </div>
              <div
                style={{ fontWeight: 700, fontSize: 20, margin: "20px 0 8px" }}
              >
                {step.title}
              </div>
              <div
                style={{
                  fontSize: 15,
                  color: "var(--muted)",
                  lineHeight: 1.5,
                  textWrap: "pretty",
                }}
              >
                {step.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhySafe({ translation }: { translation: TranslationStrings }) {
  const items = [
    {
      title: translation.safe1t,
      description: translation.safe1d,
      icon: <Ic.shield s={26} c="var(--green)" />,
    },
    {
      title: translation.safe2t,
      description: translation.safe2d,
      icon: (
        <span
          className="kaspi-glyph"
          style={{
            width: 28,
            height: 28,
            fontSize: 16,
            background: "var(--green)",
          }}
        >
          ₸
        </span>
      ),
    },
    {
      title: translation.safe3t,
      description: translation.safe3d,
      icon: <Ic.star s={24} c="var(--green)" />,
    },
  ];

  return (
    <section
      id="safe"
      className="sec"
      style={{ background: "linear-gradient(180deg, #F0F7F2, var(--bg))" }}
    >
      <div
        className="wrap g-safe"
        style={{
          display: "grid",
          gridTemplateColumns: "0.9fr 1.1fr",
          gap: 48,
          alignItems: "center",
        }}
      >
        <div>
          <div className="eyebrow" style={{ color: "var(--green-ink)" }}>
            {translation.code === "RU" ? "Доверие" : "Сенім"}
          </div>
          <h2 className="sec-title" style={{ marginTop: 10 }}>
            {translation.safeTitle}
          </h2>
          <p className="sec-sub" style={{ maxWidth: 380 }}>
            {translation.code === "RU"
              ? "Никаких хаотичных чатов и предоплат «на честное слово». Каждая поездка защищена."
              : "Бейберекет чаттар мен «сенім бойынша» төлемдер жоқ. Әр сапар қорғалған."}
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {items.map((item) => (
            <div
              key={item.title}
              className="card"
              style={{
                display: "flex",
                gap: 18,
                padding: 22,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: "rgba(14,135,90,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div
                  style={{ fontWeight: 700, fontSize: 18, marginBottom: 5 }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: 14.5,
                    color: "var(--muted)",
                    lineHeight: 1.5,
                    textWrap: "pretty",
                  }}
                >
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface DirectionsProps {
  translation: TranslationStrings;
  lang: Lang;
  onPick: (direction: Direction) => void;
}

function Directions({ translation, lang, onPick }: DirectionsProps) {
  return (
    <section id="dir" className="sec">
      <div className="wrap">
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <div className="eyebrow">
              {translation.code === "RU"
                ? "Куда едут чаще всего"
                : "Жиі баратын бағыттар"}
            </div>
            <h2 className="sec-title" style={{ marginTop: 10 }}>
              {translation.dirTitle}
            </h2>
          </div>
        </div>
        <div
          className="g3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            marginTop: 32,
          }}
        >
          {DIRECTIONS.map((direction) => (
            <div
              key={`${direction.from}-${direction.to}`}
              className="card tap"
              onClick={() => onPick(direction)}
              style={{ padding: 22 }}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  onPick(direction);
                }
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    fontWeight: 700,
                    fontSize: 19,
                  }}
                >
                  {CITIES[direction.from][lang]}{" "}
                  <Ic.arrowR s={18} c="var(--muted-2)" />{" "}
                  {CITIES[direction.to][lang]}
                </div>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    background: "var(--blue-50)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Ic.chevR s={18} c="var(--blue)" />
                </div>
              </div>
              <div
                style={{ fontSize: 14, color: "var(--muted)", marginTop: 8 }}
              >
                {(lang === "kz" ? direction.durKz : direction.dur)} ·{" "}
                {translation.rides(direction.rides)}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 6,
                  marginTop: 18,
                  paddingTop: 16,
                  borderTop: "1px solid var(--border-2)",
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    color: "var(--muted-2)",
                    fontWeight: 600,
                  }}
                >
                  {translation.dirFrom}
                </span>
                <span
                  className="num"
                  style={{ fontSize: 22, fontWeight: 800 }}
                >
                  {direction.price.toLocaleString("ru-RU")} ₸
                </span>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>
                  {translation.perSeat}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface DriverBannerProps {
  translation: TranslationStrings;
  onCreate: () => void;
}

function DriverBanner({ translation, onCreate }: DriverBannerProps) {
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div
          className="g-banner"
          style={{
            borderRadius: 28,
            padding: "48px 52px",
            background:
              "linear-gradient(135deg, var(--blue), var(--blue-700))",
            color: "#fff",
            position: "relative",
            overflow: "hidden",
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: 30,
            alignItems: "center",
          }}
        >
          <div
            aria-hidden
            style={{
              position: "absolute",
              right: -60,
              top: -60,
              width: 260,
              height: 260,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.07)",
            }}
          />
          <div
            aria-hidden
            style={{
              position: "absolute",
              right: 120,
              bottom: -90,
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.05)",
            }}
          />
          <div style={{ position: "relative" }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>
              {translation.driverCtaTitle}
            </h2>
            <p
              style={{
                fontSize: 17,
                opacity: 0.86,
                lineHeight: 1.5,
                margin: 0,
                maxWidth: 440,
                textWrap: "pretty",
              }}
            >
              {translation.driverCtaDesc}
            </p>
          </div>
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <button
              type="button"
              className="btn btn-white btn-lg"
              onClick={onCreate}
            >
              <Ic.plus s={20} c="var(--blue)" /> {translation.driverCtaBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface WebHomeProps {
  translation: TranslationStrings;
  lang: Lang;
  mode: TripMode;
  setMode: (mode: TripMode) => void;
  search: SearchState;
  setSearch: React.Dispatch<React.SetStateAction<SearchState>>;
  onSearch: () => void;
  onCreate: () => void;
  onPickDirection: (direction: Direction) => void;
}

export function WebHome({
  translation,
  lang,
  mode,
  setMode,
  search,
  setSearch,
  onSearch,
  onCreate,
  onPickDirection,
}: WebHomeProps) {
  const searchBarProps: SearchBarProps = {
    translation,
    lang,
    mode,
    setMode,
    search,
    setSearch,
    onSearch,
  };

  return (
    <div>
      <Hero {...searchBarProps} lang={lang} />
      <TrustRow translation={translation} />
      <HowItWorks translation={translation} />
      <WhySafe translation={translation} />
      <Directions
        translation={translation}
        lang={lang}
        onPick={onPickDirection}
      />
      <DriverBanner translation={translation} onCreate={onCreate} />
    </div>
  );
}

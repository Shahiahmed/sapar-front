"use client";

import type { CSSProperties, ReactNode } from "react";
import { CITIES, DIRECTIONS } from "@/lib/sapar/data";
import type {
  CityId,
  Direction,
  Lang,
  SearchState,
  TranslationStrings,
  TripMode,
} from "@/lib/sapar/types";
import { Btn, Ic } from "@/components/sapar/ui";

const stepButtonStyle: CSSProperties = {
  width: 30,
  height: 30,
  borderRadius: 9,
  background: "var(--app-bg)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 19,
  fontWeight: 600,
  color: "var(--ink-2)",
  cursor: "pointer",
};

interface ModeToggleProps {
  translation: TranslationStrings;
  mode: TripMode;
  setMode: (mode: TripMode) => void;
}

function ModeToggle({ translation, mode, setMode }: ModeToggleProps) {
  return (
    <div className="seg" style={{ boxShadow: "inset 0 0 0 1.5px var(--border)" }}>
      <div
        className="seg-thumb"
        style={{
          width: "calc(50% - 4px)",
          transform: mode === "parcel" ? "translateX(100%)" : "translateX(0)",
        }}
      />
      <div
        className={"seg-opt" + (mode === "passenger" ? " on" : "")}
        onClick={() => setMode("passenger")}
        role="button"
        tabIndex={0}
      >
        <Ic.user s={18} c={mode === "passenger" ? "var(--blue)" : "var(--muted)"} />{" "}
        {translation.passenger}
      </div>
      <div
        className={"seg-opt" + (mode === "parcel" ? " on" : "")}
        onClick={() => setMode("parcel")}
        role="button"
        tabIndex={0}
      >
        <Ic.box s={18} c={mode === "parcel" ? "var(--blue)" : "var(--muted)"} />{" "}
        {translation.parcel}
      </div>
    </div>
  );
}

interface SearchCardProps {
  translation: TranslationStrings;
  lang: Lang;
  mode: TripMode;
  setMode: (mode: TripMode) => void;
  search: SearchState;
  setSearch: React.Dispatch<React.SetStateAction<SearchState>>;
  onSearch: () => void;
  openCity: (field: "from" | "to") => void;
}

function SearchCard({
  translation,
  lang,
  mode,
  setMode,
  search,
  setSearch,
  onSearch,
  openCity,
}: SearchCardProps) {
  const cityName = (cityId: CityId) => CITIES[cityId][lang];
  const parcelSizes = [translation.sizeS, translation.sizeM, translation.sizeL];

  return (
    <div
      className="sap-card"
      style={{ padding: 14, boxShadow: "var(--shadow-float)", minWidth: 0, overflow: "hidden" }}
    >
      <ModeToggle translation={translation} mode={mode} setMode={setMode} />
      <div
        style={{
          position: "relative",
          marginTop: 12,
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: "inset 0 0 0 1.5px var(--border)",
        }}
      >
        <div className="field" onClick={() => openCity("from")}>
          <span className="field-ic">
            <Ic.dot s={18} c="var(--blue)" />
          </span>
          <div style={{ flex: 1 }}>
            <div className="field-lab">{translation.from}</div>
            <div className="field-val">{cityName(search.from)}</div>
          </div>
        </div>
        <div className="field-sep" />
        <div className="field" onClick={() => openCity("to")}>
          <span className="field-ic">
            <Ic.pin s={19} c="var(--green)" />
          </span>
          <div style={{ flex: 1 }}>
            <div className="field-lab">{translation.to}</div>
            <div className="field-val">{cityName(search.to)}</div>
          </div>
        </div>
        <button
          type="button"
          aria-label={translation.swap}
          onClick={() =>
            setSearch((current) => ({
              ...current,
              from: current.to,
              to: current.from,
            }))
          }
          className="tap"
          style={{
            position: "absolute",
            right: 14,
            top: "50%",
            transform: "translateY(-50%)",
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: "var(--card)",
            border: "none",
            boxShadow:
              "0 1px 2px rgba(20,24,32,.08), inset 0 0 0 1.5px var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--ink-2)",
            cursor: "pointer",
          }}
        >
          <Ic.swap s={17} />
        </button>
      </div>
      <div className="search-card-row">
        <div
          className="field field--compact"
          onClick={() =>
            setSearch((current) => ({
              ...current,
              date: current.date === "today" ? "tomorrow" : "today",
            }))
          }
        >
          <span className="field-ic">
            <Ic.cal s={19} c="var(--muted)" />
          </span>
          <div className="field-body">
            <div className="field-lab">{translation.when}</div>
            <div className="field-val">
              {search.date === "today" ? translation.today : translation.tomorrow}
            </div>
          </div>
        </div>
        {mode === "passenger" ? (
          <div className="field field--compact">
            <span className="field-ic">
              <Ic.user s={19} c="var(--muted)" />
            </span>
            <div className="field-body">
              <div className="field-lab">{translation.who}</div>
              <div className="field-val num">{search.pax}</div>
            </div>
            <div className="field-stepper">
              <span
                className="tap"
                onClick={(event) => {
                  event.stopPropagation();
                  setSearch((current) => ({
                    ...current,
                    pax: Math.max(1, current.pax - 1),
                  }));
                }}
                style={stepButtonStyle}
              >
                −
              </span>
              <span
                className="tap"
                onClick={(event) => {
                  event.stopPropagation();
                  setSearch((current) => ({
                    ...current,
                    pax: Math.min(4, current.pax + 1),
                  }));
                }}
                style={stepButtonStyle}
              >
                +
              </span>
            </div>
          </div>
        ) : (
          <div
            className="field field--compact"
            onClick={() =>
              setSearch((current) => ({
                ...current,
                size: (current.size + 1) % 3,
              }))
            }
          >
            <span className="field-ic">
              <Ic.box s={19} c="var(--muted)" />
            </span>
            <div className="field-body">
              <div className="field-lab">{translation.parcelSize}</div>
              <div className="field-val field-val--sm">
                {parcelSizes[search.size]}
              </div>
            </div>
          </div>
        )}
      </div>
      <Btn full onClick={onSearch} style={{ marginTop: 12 }}>
        <Ic.search s={20} c="#fff" />{" "}
        {mode === "passenger" ? translation.searchRide : translation.searchDriver}
      </Btn>
    </div>
  );
}

function TrustStrip({ translation }: { translation: TranslationStrings }) {
  const items = [
    { icon: <Ic.shield s={22} c="var(--green)" />, label: translation.trustVerified },
    { icon: <Ic.star s={20} c="var(--gold)" />, label: translation.trustRating },
    {
      icon: (
        <span className="kaspi-glyph" style={{ width: 22, height: 22, fontSize: 14 }}>
          ₸
        </span>
      ),
      label: translation.trustPay,
    },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
      {items.map((item) => (
        <div
          key={item.label}
          className="sap-card"
          style={{
            padding: "14px 8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            textAlign: "center",
          }}
        >
          {item.icon}
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--ink-2)",
              lineHeight: 1.3,
              whiteSpace: "pre-line",
            }}
          >
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function SectionTitle({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <h2
      style={{
        fontSize: 19,
        fontWeight: 700,
        letterSpacing: -0.3,
        margin: "0 0 12px",
        color: "var(--ink)",
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

function HowItWorks({ translation }: { translation: TranslationStrings }) {
  const steps = [
    {
      number: 1,
      title: translation.how1t,
      description: translation.how1d,
      icon: <Ic.search s={20} c="var(--blue)" />,
    },
    {
      number: 2,
      title: translation.how2t,
      description: translation.how2d,
      icon: <span className="kaspi-glyph">₸</span>,
    },
    {
      number: 3,
      title: translation.how3t,
      description: translation.how3d,
      icon: <Ic.car s={20} c="var(--blue)" />,
    },
  ];

  return (
    <div>
      <SectionTitle>{translation.howTitle}</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {steps.map((step) => (
          <div
            key={step.number}
            className="sap-card"
            style={{
              display: "flex",
              gap: 13,
              padding: 14,
              alignItems: "flex-start",
            }}
          >
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: "var(--blue-50)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {step.icon}
              </div>
              <span
                style={{
                  position: "absolute",
                  top: -6,
                  left: -6,
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background: "var(--ink)",
                  color: "#fff",
                  fontSize: 11,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {step.number}
              </span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 650, fontSize: 15.5, marginBottom: 3 }}>
                {step.title}
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  color: "var(--muted)",
                  lineHeight: 1.45,
                  textWrap: "pretty",
                }}
              >
                {step.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WhySafe({ translation }: { translation: TranslationStrings }) {
  const items = [
    {
      title: translation.safe1t,
      description: translation.safe1d,
      icon: <Ic.shield s={20} c="var(--green)" />,
    },
    {
      title: translation.safe2t,
      description: translation.safe2d,
      icon: (
        <span
          className="kaspi-glyph"
          style={{ background: "var(--green)", width: 22, height: 22, fontSize: 13 }}
        >
          ₸
        </span>
      ),
    },
    {
      title: translation.safe3t,
      description: translation.safe3d,
      icon: <Ic.star s={18} c="var(--green)" />,
    },
  ];

  return (
    <div
      className="sap-card"
      style={{
        padding: 16,
        background: "linear-gradient(170deg, #F0F7F2, #FFFFFF 60%)",
        boxShadow: "var(--shadow-card), inset 0 0 0 1px var(--green-50)",
      }}
    >
      <SectionTitle
        style={{
          marginBottom: 14,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Ic.shield s={20} c="var(--green)" /> {translation.safeTitle}
      </SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {items.map((item) => (
          <div
            key={item.title}
            style={{ display: "flex", gap: 12, alignItems: "flex-start" }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: "rgba(14,135,90,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {item.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 650, fontSize: 14.5, marginBottom: 2 }}>
                {item.title}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "var(--muted)",
                  lineHeight: 1.45,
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
  );
}

interface DirectionsProps {
  translation: TranslationStrings;
  lang: Lang;
  onPick: (direction: Direction) => void;
}

function Directions({ translation, lang, onPick }: DirectionsProps) {
  return (
    <div>
      <SectionTitle>{translation.dirTitle}</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {DIRECTIONS.map((direction) => (
          <div
            key={`${direction.from}-${direction.to}`}
            className="sap-card tap"
            onClick={() => onPick(direction)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "13px 14px",
            }}
            role="button"
            tabIndex={0}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 11,
                background: "var(--blue-50)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Ic.arrowR s={18} c="var(--blue)" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 650,
                  fontSize: 15.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {CITIES[direction.from][lang]}{" "}
                <span style={{ color: "var(--muted-2)" }}>→</span>{" "}
                {CITIES[direction.to][lang]}
              </div>
              <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 1 }}>
                {(lang === "kz" ? direction.durKz : direction.dur)} ·{" "}
                {translation.rides(direction.rides)}
              </div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div
                style={{ fontSize: 11, color: "var(--muted-2)", fontWeight: 600 }}
              >
                {translation.dirFrom}
              </div>
              <div className="num" style={{ fontWeight: 700, fontSize: 15.5 }}>
                {direction.price.toLocaleString("ru-RU")} ₸
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface DriverCtaProps {
  translation: TranslationStrings;
  onCreate: () => void;
}

function DriverCta({ translation, onCreate }: DriverCtaProps) {
  return (
    <div
      style={{
        borderRadius: "var(--r-lg)",
        padding: 18,
        background: "linear-gradient(150deg, var(--blue), var(--blue-700))",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -30,
          top: -30,
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.07)",
        }}
      />
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 5 }}>
          {translation.driverCtaTitle}
        </div>
        <div
          style={{
            fontSize: 13.5,
            opacity: 0.85,
            lineHeight: 1.5,
            marginBottom: 14,
            maxWidth: 250,
            textWrap: "pretty",
          }}
        >
          {translation.driverCtaDesc}
        </div>
        <Btn
          variant="outline"
          size="md"
          onClick={onCreate}
          style={{ background: "#fff", color: "var(--blue)", boxShadow: "none" }}
        >
          <Ic.plus s={18} c="var(--blue)" /> {translation.driverCtaBtn}
        </Btn>
      </div>
    </div>
  );
}

export interface MobileHomeProps {
  translation: TranslationStrings;
  lang: Lang;
  mode: TripMode;
  setMode: (mode: TripMode) => void;
  search: SearchState;
  setSearch: React.Dispatch<React.SetStateAction<SearchState>>;
  onSearch: () => void;
  openCity: (field: "from" | "to") => void;
  onCreate: () => void;
}

export function MobileHome({
  translation,
  lang,
  mode,
  setMode,
  search,
  setSearch,
  onSearch,
  openCity,
  onCreate,
}: MobileHomeProps) {
  const handlePickDirection = (direction: Direction) => {
    setSearch((current) => ({
      ...current,
      from: direction.from,
      to: direction.to,
    }));
    onSearch();
  };

  return (
    <div className="screen-in" style={{ paddingBottom: 24 }}>
      <div style={{ padding: "4px 18px 16px" }}>
        <h1
          style={{
            fontSize: 27,
            lineHeight: 1.12,
            fontWeight: 700,
            letterSpacing: -0.6,
            margin: "6px 0 8px",
            textWrap: "balance",
          }}
        >
          {translation.heroLine1}
          <br />
          <span style={{ color: "var(--blue)" }}>{translation.heroLine2}</span>
        </h1>
        <p
          style={{
            fontSize: 14.5,
            color: "var(--muted)",
            lineHeight: 1.5,
            margin: 0,
            maxWidth: 320,
            textWrap: "pretty",
          }}
        >
          {translation.heroSub}
        </p>
      </div>
      <div
        style={{
          padding: "0 16px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <SearchCard
          translation={translation}
          lang={lang}
          mode={mode}
          setMode={setMode}
          search={search}
          setSearch={setSearch}
          onSearch={onSearch}
          openCity={openCity}
        />
        <TrustStrip translation={translation} />
        <HowItWorks translation={translation} />
        <WhySafe translation={translation} />
        <Directions
          translation={translation}
          lang={lang}
          onPick={handlePickDirection}
        />
        <DriverCta translation={translation} onCreate={onCreate} />
      </div>
    </div>
  );
}

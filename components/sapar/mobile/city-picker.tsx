"use client";

import { CITY_IDS, CITIES } from "@/lib/sapar/data";
import type { CityId, Lang, TranslationStrings } from "@/lib/sapar/types";
import { Ic } from "@/components/sapar/ui";

interface CityPickerProps {
  translation: TranslationStrings;
  lang: Lang;
  field: "from" | "to";
  current: CityId;
  onSelect: (cityId: CityId) => void;
  onClose: () => void;
}

export function CityPicker({
  translation,
  lang,
  field,
  current,
  onSelect,
  onClose,
}: CityPickerProps) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background: "rgba(15,18,24,0.34)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        animation: "sapIn .2s ease",
      }}
      role="presentation"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          background: "var(--card)",
          borderRadius: "22px 22px 0 0",
          padding: "8px 0 0",
          maxHeight: "76%",
          display: "flex",
          flexDirection: "column",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div
          style={{
            width: 38,
            height: 4,
            borderRadius: 99,
            background: "var(--border)",
            margin: "8px auto 6px",
          }}
        />
        <div style={{ padding: "6px 18px 12px", fontWeight: 700, fontSize: 17 }}>
          {field === "from" ? translation.from : translation.to}
        </div>
        <div style={{ overflowY: "auto", padding: "0 10px 18px" }}>
          {CITY_IDS.map((cityId) => (
            <div
              key={cityId}
              className="tap"
              onClick={() => onSelect(cityId)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "13px 12px",
                borderRadius: 12,
                background: cityId === current ? "var(--blue-50)" : "transparent",
              }}
              role="option"
              aria-selected={cityId === current}
            >
              <Ic.pin
                s={19}
                c={cityId === current ? "var(--blue)" : "var(--muted-2)"}
              />
              <span style={{ flex: 1, fontWeight: 600, fontSize: 16 }}>
                {CITIES[cityId][lang]}
              </span>
              {cityId === current && (
                <Ic.check s={16} c="var(--blue)" w={2.6} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

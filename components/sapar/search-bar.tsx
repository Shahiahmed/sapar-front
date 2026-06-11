"use client";

import { useState } from "react";
import { CITY_IDS, CITIES } from "@/lib/sapar/data";
import type {
  CityId,
  Lang,
  SearchState,
  TranslationStrings,
  TripMode,
} from "@/lib/sapar/types";
import { Ic } from "@/components/sapar/ui";

const dropdownStepStyle = {
  width: 32,
  height: 32,
  borderRadius: 9,
  background: "var(--bg)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 20,
  fontWeight: 600,
  color: "var(--ink-2)",
  cursor: "pointer",
} as const;

type DropdownField = "from" | "to" | "date" | "pax" | null;

interface BackdropProps {
  onClose: () => void;
}

function Backdrop({ onClose }: BackdropProps) {
  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 20 }}
      role="presentation"
    />
  );
}

export interface SearchBarProps {
  translation: TranslationStrings;
  lang: Lang;
  mode: TripMode;
  setMode: (mode: TripMode) => void;
  search: SearchState;
  setSearch: React.Dispatch<React.SetStateAction<SearchState>>;
  onSearch: () => void;
}

export function SearchBar({
  translation,
  lang,
  mode,
  setMode,
  search,
  setSearch,
  onSearch,
}: SearchBarProps) {
  const [dropdown, setDropdown] = useState<DropdownField>(null);

  const cityName = (cityId: CityId) => CITIES[cityId][lang];
  const parcelSizes = [
    translation.sizeS,
    translation.sizeM,
    translation.sizeL,
  ];

  const pickCity = (field: "from" | "to", cityId: CityId) => {
    setSearch((current) => {
      const otherField = field === "from" ? "to" : "from";

      if (current[otherField] === cityId) {
        return {
          ...current,
          [field]: cityId,
          [otherField]: current[field],
        };
      }

      return { ...current, [field]: cityId };
    });
    setDropdown(null);
  };

  const CityDropdown = ({ field }: { field: "from" | "to" }) => (
    <div className="dd" onClick={(event) => event.stopPropagation()} role="listbox">
      {CITY_IDS.map((cityId) => (
        <div
          key={cityId}
          className={"dd-row" + (search[field] === cityId ? " on" : "")}
          onClick={() => pickCity(field, cityId)}
          role="option"
          aria-selected={search[field] === cityId}
        >
          <Ic.pin
            s={18}
            c={search[field] === cityId ? "var(--blue)" : "var(--muted-2)"}
          />
          <span style={{ flex: 1 }}>{cityName(cityId)}</span>
          {search[field] === cityId && (
            <Ic.check s={16} c="var(--blue)" w={2.6} />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <div className="mode-pills" style={{ marginBottom: 16 }}>
        <div
          className="thumb"
          style={{
            left: 5,
            width: "calc(50% - 5px)",
            transform:
              mode === "parcel" ? "translateX(100%)" : "translateX(0)",
          }}
        />
        <div
          className={"opt" + (mode === "passenger" ? " on" : "")}
          onClick={() => setMode("passenger")}
          role="button"
          tabIndex={0}
        >
          <Ic.user
            s={18}
            c={mode === "passenger" ? "#fff" : "var(--muted)"}
          />{" "}
          {translation.passenger}
        </div>
        <div
          className={"opt" + (mode === "parcel" ? " on" : "")}
          onClick={() => setMode("parcel")}
          role="button"
          tabIndex={0}
        >
          <Ic.box s={18} c={mode === "parcel" ? "#fff" : "var(--muted)"} />{" "}
          {translation.parcel}
        </div>
      </div>

      {dropdown && <Backdrop onClose={() => setDropdown(null)} />}
      <div
        className="searchbar"
        style={{ position: "relative", zIndex: dropdown ? 25 : 1 }}
      >
        <div
          className="sb-field"
          onClick={() =>
            setDropdown(dropdown === "from" ? null : "from")
          }
        >
          <span className="sb-ic">
            <Ic.dot s={18} c="var(--blue)" />
          </span>
          <div style={{ minWidth: 0 }}>
            <div className="sb-lab">{translation.from}</div>
            <div className="sb-val">{cityName(search.from)}</div>
          </div>
          {dropdown === "from" && <CityDropdown field="from" />}
        </div>
        <button
          type="button"
          className="sb-swap"
          aria-label={translation.swap}
          onClick={(event) => {
            event.stopPropagation();
            setSearch((current) => ({
              ...current,
              from: current.to,
              to: current.from,
            }));
          }}
        >
          <Ic.swap s={17} />
        </button>
        <div
          className="sb-field"
          onClick={() => setDropdown(dropdown === "to" ? null : "to")}
        >
          <span className="sb-ic">
            <Ic.pin s={19} c="var(--green)" />
          </span>
          <div style={{ minWidth: 0 }}>
            <div className="sb-lab">{translation.to}</div>
            <div className="sb-val">{cityName(search.to)}</div>
          </div>
          {dropdown === "to" && <CityDropdown field="to" />}
        </div>
        <div className="sb-div" />
        <div
          className="sb-field"
          onClick={() =>
            setDropdown(dropdown === "date" ? null : "date")
          }
          style={{ flex: 0.7 }}
        >
          <span className="sb-ic">
            <Ic.cal s={19} />
          </span>
          <div style={{ minWidth: 0 }}>
            <div className="sb-lab">{translation.when}</div>
            <div className="sb-val">
              {search.date === "today"
                ? translation.today
                : translation.tomorrow}
            </div>
          </div>
          {dropdown === "date" && (
            <div
              className="dd"
              onClick={(event) => event.stopPropagation()}
              style={{ minWidth: 180 }}
            >
              {(["today", "tomorrow"] as const).map((dateValue) => (
                <div
                  key={dateValue}
                  className={
                    "dd-row" + (search.date === dateValue ? " on" : "")
                  }
                  onClick={() => {
                    setSearch((current) => ({ ...current, date: dateValue }));
                    setDropdown(null);
                  }}
                >
                  <Ic.cal
                    s={17}
                    c={
                      search.date === dateValue
                        ? "var(--blue)"
                        : "var(--muted-2)"
                    }
                  />
                  <span style={{ flex: 1 }}>
                    {dateValue === "today"
                      ? translation.today
                      : translation.tomorrow}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="sb-div" />
        <div
          className="sb-field"
          onClick={() => setDropdown(dropdown === "pax" ? null : "pax")}
          style={{ flex: 0.75 }}
        >
          <span className="sb-ic">
            {mode === "passenger" ? <Ic.user s={19} /> : <Ic.box s={19} />}
          </span>
          <div style={{ minWidth: 0 }}>
            <div className="sb-lab">
              {mode === "passenger"
                ? translation.who
                : translation.parcelSize}
            </div>
            <div className="sb-val">
              {mode === "passenger"
                ? search.pax
                : parcelSizes[search.size]}
            </div>
          </div>
          {dropdown === "pax" && (
            <div
              className="dd"
              onClick={(event) => event.stopPropagation()}
              style={{ minWidth: 210 }}
            >
              {mode === "passenger" ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px 10px",
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{translation.who}</span>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <span
                      className="tap"
                      onClick={() =>
                        setSearch((current) => ({
                          ...current,
                          pax: Math.max(1, current.pax - 1),
                        }))
                      }
                      style={dropdownStepStyle}
                    >
                      −
                    </span>
                    <b
                      className="num"
                      style={{ width: 18, textAlign: "center" }}
                    >
                      {search.pax}
                    </b>
                    <span
                      className="tap"
                      onClick={() =>
                        setSearch((current) => ({
                          ...current,
                          pax: Math.min(4, current.pax + 1),
                        }))
                      }
                      style={dropdownStepStyle}
                    >
                      +
                    </span>
                  </div>
                </div>
              ) : (
                parcelSizes.map((sizeLabel, index) => (
                  <div
                    key={sizeLabel}
                    className={
                      "dd-row" + (search.size === index ? " on" : "")
                    }
                    onClick={() => {
                      setSearch((current) => ({ ...current, size: index }));
                      setDropdown(null);
                    }}
                  >
                    <Ic.box
                      s={17}
                      c={
                        search.size === index
                          ? "var(--blue)"
                          : "var(--muted-2)"
                      }
                    />
                    <span style={{ flex: 1 }}>{sizeLabel}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onSearch}
          style={{ borderRadius: 12, padding: "0 28px", margin: 2 }}
        >
          <Ic.search s={20} c="#fff" />{" "}
          {mode === "passenger"
            ? translation.searchRide
            : translation.searchDriver}
        </button>
      </div>
    </div>
  );
}

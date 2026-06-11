"use client";

import { useMemo, useState } from "react";
import { CITIES, RIDES } from "@/lib/sapar/data";
import type {
  Lang,
  ResultsFilters,
  Ride,
  SearchState,
  SortOption,
  TranslationStrings,
  TripMode,
} from "@/lib/sapar/types";
import { SearchBar, type SearchBarProps } from "@/components/sapar/search-bar";
import { Avatar, Ic, Rating } from "@/components/sapar/ui";

interface RideRowCardProps {
  translation: TranslationStrings;
  lang: Lang;
  ride: Ride;
  mode: TripMode;
  search: SearchState;
  onOpen: (ride: Ride) => void;
}

function RideRowCard({
  translation,
  lang,
  ride,
  mode,
  search,
  onOpen,
}: RideRowCardProps) {
  const price = mode === "passenger" ? ride.seatPrice : ride.parcelPrice;
  const unit =
    mode === "passenger" ? translation.seat : translation.parcelLabel;

  return (
    <div
      className="card"
      style={{ padding: 0, overflow: "hidden", display: "flex" }}
    >
      <div
        style={{
          flex: 1,
          padding: 22,
          display: "grid",
          gridTemplateColumns: "1.15fr 1.25fr",
          gap: 24,
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", gap: 15 }}>
          <Avatar
            initials={ride.initials}
            hue={ride.hue}
            size={62}
            verified={ride.verified}
          />
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              <span style={{ fontWeight: 700, fontSize: 18 }}>{ride.name}</span>
              {ride.verified && (
                <span
                  className="verified"
                  style={{ padding: "2px 8px 2px 5px", fontSize: 12 }}
                >
                  <span className="tick">
                    <Ic.check s={9} c="#fff" w={3} />
                  </span>
                  {translation.verified}
                </span>
              )}
            </div>
            <div
              style={{
                marginTop: 5,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Rating value={ride.rating} reviews={null} size={15} />
              <span style={{ color: "var(--muted)", fontSize: 13.5 }}>
                {translation.reviewsN(ride.reviews)}
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 13.5,
                color: "var(--muted)",
              }}
            >
              <Ic.car s={17} c="var(--muted-2)" /> {ride.car} · {ride.year}
            </div>
          </div>
        </div>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ textAlign: "center" }}>
              <div className="num" style={{ fontWeight: 700, fontSize: 18 }}>
                {ride.depart}
              </div>
              <div
                style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 2 }}
              >
                {CITIES[search.from][lang]}
              </div>
            </div>
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 5,
                padding: "0 4px",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--blue)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  flex: 1,
                  height: 2,
                  background:
                    "repeating-linear-gradient(90deg, var(--border) 0 6px, transparent 6px 12px)",
                }}
              />
              <Ic.car s={17} c="var(--muted)" />
              <span
                style={{
                  flex: 1,
                  height: 2,
                  background:
                    "repeating-linear-gradient(90deg, var(--border) 0 6px, transparent 6px 12px)",
                }}
              />
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "var(--green)",
                  flexShrink: 0,
                }}
              />
            </div>
            <div style={{ textAlign: "center" }}>
              <div className="num" style={{ fontWeight: 700, fontSize: 18 }}>
                {ride.arrive}
              </div>
              <div
                style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 2 }}
              >
                {CITIES[search.to][lang]}
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: 14,
              display: "flex",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            {mode === "passenger" ? (
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 650,
                  color:
                    ride.seatsFree <= 1 ? "var(--kaspi)" : "var(--green-ink)",
                }}
              >
                {translation.seats(ride.seatsFree)}
              </span>
            ) : (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 13,
                  fontWeight: 650,
                  color: "var(--green-ink)",
                }}
              >
                <Ic.box s={15} c="var(--green)" /> {translation.takesParcels}
              </span>
            )}
            {ride.instant && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: "var(--blue)",
                }}
              >
                <Ic.bolt s={13} c="var(--gold)" /> {translation.instant}
              </span>
            )}
          </div>
        </div>
      </div>
      <div
        style={{
          width: 188,
          flexShrink: 0,
          borderLeft: "1px solid var(--border-2)",
          padding: 22,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 14,
          background: "linear-gradient(180deg, #FBFBF9, #fff)",
        }}
      >
        <div style={{ textAlign: "right" }}>
          <div
            className="num"
            style={{ fontWeight: 800, fontSize: 26, letterSpacing: -0.5 }}
          >
            {price.toLocaleString("ru-RU")} ₸
          </div>
          <div
            style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}
          >
            / {unit}
          </div>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-md"
          style={{ width: "100%" }}
          onClick={() => onOpen(ride)}
        >
          {translation.book}
        </button>
      </div>
    </div>
  );
}

interface FilterPanelProps {
  translation: TranslationStrings;
  sort: SortOption;
  setSort: (sort: SortOption) => void;
  filters: ResultsFilters;
  setFilters: React.Dispatch<React.SetStateAction<ResultsFilters>>;
  mode: TripMode;
}

function FilterPanel({
  translation,
  sort,
  setSort,
  filters,
  setFilters,
  mode,
}: FilterPanelProps) {
  const Section = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <div style={{ padding: "18px 20px", borderBottom: "1px solid var(--border-2)" }}>
      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>
        {title}
      </div>
      {children}
    </div>
  );

  const Radio = ({
    isActive,
    label,
    onClick,
  }: {
    isActive: boolean;
    label: string;
    onClick: () => void;
  }) => (
    <div
      className="tap"
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "7px 0",
      }}
    >
      <span
        style={{
          width: 19,
          height: 19,
          borderRadius: "50%",
          boxShadow: isActive
            ? "inset 0 0 0 6px var(--blue)"
            : "inset 0 0 0 1.6px var(--border)",
          transition: "box-shadow .15s",
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize: 14.5,
          fontWeight: isActive ? 650 : 500,
          color: isActive ? "var(--ink)" : "var(--ink-2)",
        }}
      >
        {label}
      </span>
    </div>
  );

  const Check = ({
    isActive,
    label,
    onClick,
    icon,
  }: {
    isActive: boolean;
    label: string;
    onClick: () => void;
    icon: React.ReactNode;
  }) => (
    <div
      className="tap"
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "7px 0",
      }}
    >
      <span
        style={{
          width: 20,
          height: 20,
          borderRadius: 6,
          background: isActive ? "var(--green)" : "var(--card)",
          boxShadow: isActive
            ? "none"
            : "inset 0 0 0 1.6px var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transition: "all .15s",
        }}
      >
        {isActive && <Ic.check s={12} c="#fff" w={3} />}
      </span>
      <span
        style={{
          flex: 1,
          fontSize: 14.5,
          fontWeight: 500,
          color: "var(--ink-2)",
          display: "inline-flex",
          alignItems: "center",
          gap: 7,
        }}
      >
        {icon}
        {label}
      </span>
    </div>
  );

  const timeOptions = [
    {
      id: "all" as const,
      label: translation.code === "RU" ? "Любое" : "Кез келген",
    },
    {
      id: "morning" as const,
      label: translation.code === "RU" ? "Утро" : "Таң",
      sub: "06–12",
    },
    {
      id: "day" as const,
      label: translation.code === "RU" ? "День" : "Күн",
      sub: "12–18",
    },
    {
      id: "evening" as const,
      label: translation.code === "RU" ? "Вечер" : "Кеш",
      sub: "18–24",
    },
  ];

  return (
    <div
      className="card"
      style={{ padding: 0, position: "sticky", top: 88, overflow: "hidden" }}
    >
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid var(--border-2)",
          display: "flex",
          alignItems: "center",
          gap: 9,
        }}
      >
        <Ic.slider s={18} c="var(--ink)" />{" "}
        <span style={{ fontWeight: 700, fontSize: 16 }}>
          {translation.code === "RU" ? "Фильтры" : "Сүзгілер"}
        </span>
      </div>
      <Section title={translation.sort}>
        <Radio
          isActive={sort === "cheap"}
          label={translation.sortCheap}
          onClick={() => setSort("cheap")}
        />
        <Radio
          isActive={sort === "early"}
          label={translation.sortEarly}
          onClick={() => setSort("early")}
        />
        <Radio
          isActive={sort === "rating"}
          label={translation.sortRating}
          onClick={() => setSort("rating")}
        />
      </Section>
      <Section title={translation.code === "RU" ? "Доверие" : "Сенім"}>
        <Check
          isActive={filters.verified}
          label={translation.fVerified}
          onClick={() =>
            setFilters((current) => ({
              ...current,
              verified: !current.verified,
            }))
          }
          icon={<Ic.shield s={16} c="var(--green)" />}
        />
        {mode === "passenger" ? (
          <Check
            isActive={filters.seats}
            label={translation.fSeats}
            onClick={() =>
              setFilters((current) => ({ ...current, seats: !current.seats }))
            }
            icon={<Ic.user s={16} c="var(--muted)" />}
          />
        ) : (
          <Check
            isActive={filters.parcel}
            label={translation.fParcel}
            onClick={() =>
              setFilters((current) => ({
                ...current,
                parcel: !current.parcel,
              }))
            }
            icon={<Ic.box s={16} c="var(--muted)" />}
          />
        )}
      </Section>
      <Section title={translation.departs}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 8,
          }}
        >
          {timeOptions.map((timeOption) => {
            const isActive = filters.time === timeOption.id;

            return (
              <div
                key={timeOption.id}
                className="tap"
                onClick={() =>
                  setFilters((current) => ({
                    ...current,
                    time: timeOption.id,
                  }))
                }
                style={{
                  padding: "9px 10px",
                  borderRadius: 10,
                  textAlign: "center",
                  background: isActive ? "var(--blue)" : "var(--card)",
                  color: isActive ? "#fff" : "var(--ink-2)",
                  boxShadow: isActive
                    ? "none"
                    : "inset 0 0 0 1.5px var(--border)",
                  transition: "all .15s",
                }}
              >
                <div style={{ fontSize: 13.5, fontWeight: 650 }}>
                  {timeOption.label}
                </div>
                {timeOption.sub && (
                  <div
                    style={{
                      fontSize: 11,
                      opacity: isActive ? 0.8 : 0.55,
                    }}
                    className="num"
                  >
                    {timeOption.sub}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

export interface WebResultsProps extends SearchBarProps {
  onOpen: (ride: Ride) => void;
}

export function WebResults({
  translation,
  lang,
  mode,
  setMode,
  search,
  setSearch,
  onSearch,
  onOpen,
}: WebResultsProps) {
  const [sort, setSort] = useState<SortOption>("cheap");
  const [filters, setFilters] = useState<ResultsFilters>({
    verified: false,
    seats: false,
    parcel: false,
    time: "all",
  });

  const rides = useMemo(() => {
    let list = [...RIDES];

    if (mode === "parcel") {
      list = list.filter((ride) => ride.takesParcels);
    }

    if (filters.verified) {
      list = list.filter((ride) => ride.verified);
    }

    if (mode === "passenger" && filters.seats) {
      list = list.filter((ride) => ride.seatsFree >= 2);
    }

    if (mode === "parcel" && filters.parcel) {
      list = list.filter((ride) => ride.takesParcels);
    }

    if (filters.time !== "all") {
      list = list.filter((ride) => {
        const hour = parseInt(ride.depart.split(":")[0], 10);

        if (filters.time === "morning") {
          return hour >= 6 && hour < 12;
        }

        if (filters.time === "day") {
          return hour >= 12 && hour < 18;
        }

        return hour >= 18 || hour < 6;
      });
    }

    list.sort((left, right) => {
      if (sort === "cheap") {
        return mode === "passenger"
          ? left.seatPrice - right.seatPrice
          : left.parcelPrice - right.parcelPrice;
      }

      if (sort === "early") {
        return left.depart.localeCompare(right.depart);
      }

      return (
        right.rating - left.rating || right.reviews - left.reviews
      );
    });

    return list;
  }, [filters, mode, sort]);

  const cityName = (cityId: SearchState["from"]) => CITIES[cityId][lang];

  return (
    <div style={{ paddingBottom: 60 }}>
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid var(--border-2)",
          padding: "20px 0",
        }}
      >
        <div className="wrap">
          <SearchBar
            translation={translation}
            lang={lang}
            mode={mode}
            setMode={setMode}
            search={search}
            setSearch={setSearch}
            onSearch={onSearch}
          />
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 26 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 18,
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 26,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              {cityName(search.from)}{" "}
              <Ic.arrowR s={20} c="var(--muted-2)" /> {cityName(search.to)}
            </h1>
            <div style={{ fontSize: 14.5, color: "var(--muted)", marginTop: 5 }}>
              {search.date === "today"
                ? translation.today
                : translation.tomorrow}{" "}
              · {translation.resFound(rides.length)}
            </div>
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 14px",
              borderRadius: 12,
              background: "var(--green-50)",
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
            </span>
            <span
              style={{
                fontSize: 13.5,
                color: "var(--green-ink)",
                fontWeight: 600,
              }}
            >
              {translation.kaspiHold}
            </span>
          </div>
        </div>

        <div
          className="results-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "288px 1fr",
            gap: 24,
            alignItems: "start",
          }}
        >
          <FilterPanel
            translation={translation}
            sort={sort}
            setSort={setSort}
            filters={filters}
            setFilters={setFilters}
            mode={mode}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {rides.length === 0 && (
              <div
                className="card"
                style={{
                  padding: 48,
                  textAlign: "center",
                  color: "var(--muted)",
                }}
              >
                {translation.code === "RU"
                  ? "По выбранным фильтрам поездок не найдено."
                  : "Таңдалған сүзгілер бойынша сапар табылмады."}
              </div>
            )}
            {rides.map((ride) => (
              <RideRowCard
                key={ride.id}
                translation={translation}
                lang={lang}
                ride={ride}
                mode={mode}
                search={search}
                onOpen={onOpen}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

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
import { Avatar, Ic, Rating, VerifiedBadge } from "@/components/sapar/ui";

interface ResultsHeaderProps {
  translation: TranslationStrings;
  lang: Lang;
  search: SearchState;
  onBack: () => void;
}

function ResultsHeader({
  translation,
  lang,
  search,
  onBack,
}: ResultsHeaderProps) {
  const cityName = (cityId: SearchState["from"]) => CITIES[cityId][lang];

  return (
    <header
      style={{
        background: "var(--card)",
        boxShadow: "0 1px 0 var(--border-2)",
        position: "sticky",
        top: 0,
        zIndex: 5,
        paddingTop: "max(46px, calc(env(safe-area-inset-top) + 8px))",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 14px 4px",
        }}
      >
        <button
          type="button"
          className="tap"
          onClick={onBack}
          aria-label="back"
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            border: "none",
            background: "var(--app-bg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--ink)",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <Ic.back s={21} />
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              fontWeight: 700,
              fontSize: 16.5,
            }}
          >
            {cityName(search.from)}{" "}
            <Ic.arrowR s={15} c="var(--muted-2)" /> {cityName(search.to)}
          </div>
          <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 1 }}>
            {search.date === "today" ? translation.today : translation.tomorrow}{" "}
            ·{" "}
            {search.mode === "passenger"
              ? translation.whoVal(search.pax)
              : translation.parcel}
          </div>
        </div>
        <button
          type="button"
          className="tap"
          onClick={onBack}
          style={{
            height: 34,
            padding: "0 12px",
            borderRadius: 10,
            border: "none",
            background: "var(--blue-50)",
            color: "var(--blue)",
            fontWeight: 650,
            fontSize: 13,
            fontFamily: "inherit",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          {translation.editSearch}
        </button>
      </div>
    </header>
  );
}

interface FilterBarProps {
  translation: TranslationStrings;
  sort: SortOption;
  setSort: React.Dispatch<React.SetStateAction<SortOption>>;
  filters: ResultsFilters;
  setFilters: React.Dispatch<React.SetStateAction<ResultsFilters>>;
  mode: TripMode;
}

function FilterBar({
  translation,
  sort,
  setSort,
  filters,
  setFilters,
  mode,
}: FilterBarProps) {
  const sortLabels = {
    cheap: translation.sortCheap,
    early: translation.sortEarly,
    rating: translation.sortRating,
  };

  const cycleSort = () => {
    setSort((current) =>
      current === "cheap" ? "early" : current === "early" ? "rating" : "cheap",
    );
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        padding: "12px 16px",
        overflowX: "auto",
        scrollbarWidth: "none",
      }}
    >
      <div
        className="chip"
        onClick={cycleSort}
        style={{ boxShadow: "inset 0 0 0 1.5px var(--border)" }}
      >
        <Ic.slider s={16} c="var(--ink-2)" /> {sortLabels[sort]}
      </div>
      <div
        className={"chip" + (filters.verified ? " on-green" : "")}
        onClick={() =>
          setFilters((current) => ({ ...current, verified: !current.verified }))
        }
      >
        <Ic.check
          s={14}
          c={filters.verified ? "#fff" : "var(--green)"}
          w={2.6}
        />{" "}
        {translation.fVerified}
      </div>
      {mode === "passenger" ? (
        <div
          className={"chip" + (filters.seats ? " on" : "")}
          onClick={() =>
            setFilters((current) => ({ ...current, seats: !current.seats }))
          }
        >
          {translation.fSeats}
        </div>
      ) : (
        <div
          className={"chip" + (filters.parcel ? " on" : "")}
          onClick={() =>
            setFilters((current) => ({ ...current, parcel: !current.parcel }))
          }
        >
          <Ic.box s={15} c={filters.parcel ? "#fff" : "var(--ink-2)"} />{" "}
          {translation.fParcel}
        </div>
      )}
    </div>
  );
}

interface RideCardProps {
  translation: TranslationStrings;
  lang: Lang;
  ride: Ride;
  mode: TripMode;
  search: SearchState;
  onOpen: (ride: Ride) => void;
}

function RideCard({
  translation,
  lang,
  ride,
  mode,
  search,
  onOpen,
}: RideCardProps) {
  const price = mode === "passenger" ? ride.seatPrice : ride.parcelPrice;
  const unit = mode === "passenger" ? translation.seat : translation.parcelLabel;

  return (
    <div
      className="sap-card tap"
      onClick={() => onOpen(ride)}
      style={{ padding: 14, position: "relative" }}
      role="button"
      tabIndex={0}
    >
      <div style={{ display: "flex", gap: 12 }}>
        <Avatar
          initials={ride.initials}
          hue={ride.hue}
          size={52}
          verified={ride.verified}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              flexWrap: "wrap",
            }}
          >
            <span style={{ fontWeight: 700, fontSize: 16 }}>{ride.name}</span>
            {ride.verified && (
              <VerifiedBadge label={translation.verified} compact />
            )}
          </div>
          <div
            style={{
              marginTop: 4,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Rating value={ride.rating} reviews={null} size={14} />
            <span style={{ color: "var(--muted)", fontSize: 12.5 }}>
              {translation.reviewsN(ride.reviews)}
            </span>
          </div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div
            className="num"
            style={{ fontWeight: 800, fontSize: 19, letterSpacing: -0.3 }}
          >
            {price.toLocaleString("ru-RU")} ₸
          </div>
          <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 600 }}>
            / {unit}
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          margin: "14px 0 12px",
          padding: "0 2px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div className="num" style={{ fontWeight: 700, fontSize: 15 }}>
            {ride.depart}
          </div>
          <div style={{ fontSize: 11, color: "var(--muted-2)" }}>
            {CITIES[search.from][lang].slice(0, 3)}.
          </div>
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 4 }}>
          <span
            style={{
              width: 7,
              height: 7,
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
          <Ic.car s={16} c="var(--muted)" />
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
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "var(--green)",
              flexShrink: 0,
            }}
          />
        </div>
        <div style={{ textAlign: "center" }}>
          <div className="num" style={{ fontWeight: 700, fontSize: 15 }}>
            {ride.arrive}
          </div>
          <div style={{ fontSize: 11, color: "var(--muted-2)" }}>
            {CITIES[search.to][lang].slice(0, 3)}.
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          paddingTop: 12,
          borderTop: "1px solid var(--border-2)",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
            color: "var(--muted)",
            fontWeight: 500,
          }}
        >
          <Ic.car s={16} c="var(--muted-2)" /> {ride.car} · {ride.year}
        </span>
        <span style={{ flex: 1 }} />
        {mode === "passenger" ? (
          <span
            style={{
              fontSize: 12.5,
              fontWeight: 650,
              color: ride.seatsFree <= 1 ? "var(--kaspi)" : "var(--green-ink)",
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
              fontSize: 12.5,
              fontWeight: 650,
              color: "var(--green-ink)",
            }}
          >
            <Ic.box s={15} c="var(--green)" /> {translation.takesParcels}
          </span>
        )}
      </div>
      {ride.instant && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            marginTop: 10,
            fontSize: 12,
            fontWeight: 600,
            color: "var(--blue)",
          }}
        >
          <Ic.bolt s={13} c="var(--gold)" /> {translation.instant}
        </div>
      )}
    </div>
  );
}

export interface MobileResultsProps {
  translation: TranslationStrings;
  lang: Lang;
  search: SearchState;
  onBack: () => void;
  onOpen: (ride: Ride) => void;
}

export function MobileResults({
  translation,
  lang,
  search,
  onBack,
  onOpen,
}: MobileResultsProps) {
  const mode = search.mode;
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

    list.sort((left, right) => {
      if (sort === "cheap") {
        return mode === "passenger"
          ? left.seatPrice - right.seatPrice
          : left.parcelPrice - right.parcelPrice;
      }

      if (sort === "early") {
        return left.depart.localeCompare(right.depart);
      }

      return right.rating - left.rating || right.reviews - left.reviews;
    });

    return list;
  }, [filters, mode, sort]);

  return (
    <div
      className="screen-in"
      style={{ display: "flex", flexDirection: "column", height: "100%" }}
    >
      <ResultsHeader
        translation={translation}
        lang={lang}
        search={search}
        onBack={onBack}
      />
      <div className="sap-scroll">
        <FilterBar
          translation={translation}
          sort={sort}
          setSort={setSort}
          filters={filters}
          setFilters={setFilters}
          mode={mode}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            margin: "0 16px 4px",
            padding: "9px 12px",
            borderRadius: 11,
            background: "var(--green-50)",
          }}
        >
          <span
            className="kaspi-glyph"
            style={{
              width: 18,
              height: 18,
              fontSize: 11,
              background: "var(--green)",
            }}
          >
            ₸
          </span>
          <span
            style={{
              fontSize: 12.5,
              color: "var(--green-ink)",
              fontWeight: 600,
            }}
          >
            {translation.kaspiHold}
          </span>
        </div>
        <div style={{ padding: "6px 16px 0" }}>
          <span style={{ fontSize: 13.5, fontWeight: 650, color: "var(--muted)" }}>
            {translation.resFound(rides.length)}
          </span>
        </div>
        <div
          style={{
            padding: "8px 16px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {rides.map((ride) => (
            <RideCard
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
  );
}

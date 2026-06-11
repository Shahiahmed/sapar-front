import { DEFAULT_SEARCH, CITY_IDS } from "./data";
import type {
  CityId,
  SearchState,
  TripDate,
  TripMode,
} from "./types";

function isCityId(value: string): value is CityId {
  return CITY_IDS.includes(value as CityId);
}

function isTripDate(value: string): value is TripDate {
  return value === "today" || value === "tomorrow";
}

function isTripMode(value: string): value is TripMode {
  return value === "passenger" || value === "parcel";
}

export function parseSearchParams(
  params: URLSearchParams,
): SearchState {
  const fromParam = params.get("from") ?? DEFAULT_SEARCH.from;
  const toParam = params.get("to") ?? DEFAULT_SEARCH.to;
  const dateParam = params.get("date") ?? DEFAULT_SEARCH.date;
  const modeParam = params.get("mode") ?? DEFAULT_SEARCH.mode;
  const paxParam = Number(params.get("pax") ?? DEFAULT_SEARCH.pax);
  const sizeParam = Number(params.get("size") ?? DEFAULT_SEARCH.size);

  return {
    from: isCityId(fromParam) ? fromParam : DEFAULT_SEARCH.from,
    to: isCityId(toParam) ? toParam : DEFAULT_SEARCH.to,
    date: isTripDate(dateParam) ? dateParam : DEFAULT_SEARCH.date,
    mode: isTripMode(modeParam) ? modeParam : DEFAULT_SEARCH.mode,
    pax: Number.isFinite(paxParam)
      ? Math.min(4, Math.max(1, paxParam))
      : DEFAULT_SEARCH.pax,
    size: Number.isFinite(sizeParam)
      ? Math.min(2, Math.max(0, sizeParam))
      : DEFAULT_SEARCH.size,
  };
}

export function buildResultsHref(search: SearchState): string {
  const params = new URLSearchParams({
    from: search.from,
    to: search.to,
    date: search.date,
    mode: search.mode,
    pax: String(search.pax),
    size: String(search.size),
  });

  return `/results?${params.toString()}`;
}

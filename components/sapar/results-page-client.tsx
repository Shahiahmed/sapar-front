"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { parseSearchParams, buildResultsHref } from "@/lib/sapar/search-params";
import type { SearchState, TripMode } from "@/lib/sapar/types";
import { DesktopChrome } from "@/components/sapar/desktop-chrome";
import { MobileResultsPageClient } from "@/components/sapar/mobile/mobile-results-page-client";
import { useSapar } from "@/components/sapar/sapar-provider";
import { WebResults } from "@/components/sapar/web-results";

function DesktopResultsPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang, translation, flash } = useSapar();

  const initialSearch = useMemo(
    () => parseSearchParams(searchParams),
    [searchParams],
  );

  const [mode, setMode] = useState<TripMode>(initialSearch.mode);
  const [search, setSearch] = useState<SearchState>(initialSearch);

  useEffect(() => {
    const parsedSearch = parseSearchParams(searchParams);
    setMode(parsedSearch.mode);
    setSearch(parsedSearch);
  }, [searchParams]);

  const handleSearch = () => {
    const nextSearch = { ...search, mode };
    router.push(buildResultsHref(nextSearch));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenRide = () => {
    flash(
      lang === "ru"
        ? "Детали поездки и бронирование — следующий экран"
        : "Сапар мәліметі мен брондау — келесі экран",
    );
  };

  return (
    <DesktopChrome>
      <WebResults
        translation={translation}
        lang={lang}
        mode={mode}
        setMode={setMode}
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
        onOpen={handleOpenRide}
      />
    </DesktopChrome>
  );
}

function ResultsPageResponsive() {
  const searchParams = useSearchParams();

  return (
    <>
      <div className="sap-layout-mobile">
        <MobileResultsPageClient searchParams={searchParams} />
      </div>
      <div className="sap-layout-desktop">
        <DesktopResultsPageClient />
      </div>
    </>
  );
}

export function ResultsPageClient() {
  return (
    <Suspense fallback={null}>
      <ResultsPageResponsive />
    </Suspense>
  );
}

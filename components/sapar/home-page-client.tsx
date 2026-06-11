"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_SEARCH } from "@/lib/sapar/data";
import { buildResultsHref } from "@/lib/sapar/search-params";
import type { Direction, SearchState, TripMode } from "@/lib/sapar/types";
import { DesktopChrome } from "@/components/sapar/desktop-chrome";
import { MobileHomePageClient } from "@/components/sapar/mobile/mobile-home-page-client";
import { useSapar } from "@/components/sapar/sapar-provider";
import { WebHome } from "@/components/sapar/web-home";

function DesktopHomePageClient() {
  const router = useRouter();
  const { lang, translation, flash } = useSapar();
  const [mode, setMode] = useState<TripMode>(DEFAULT_SEARCH.mode);
  const [search, setSearch] = useState<SearchState>(DEFAULT_SEARCH);

  const navigateToResults = (nextSearch: SearchState) => {
    router.push(buildResultsHref(nextSearch));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearch = () => {
    navigateToResults({ ...search, mode });
  };

  const handleCreate = () => {
    flash(
      lang === "ru"
        ? "Экран «Создать поездку» — следующий в макетах"
        : "«Сапар жариялау» экраны — келесі макетте",
    );
  };

  const handlePickDirection = (direction: Direction) => {
    const nextSearch: SearchState = {
      ...search,
      from: direction.from,
      to: direction.to,
      mode,
    };

    setSearch(nextSearch);
    navigateToResults(nextSearch);
  };

  return (
    <DesktopChrome>
      <WebHome
        translation={translation}
        lang={lang}
        mode={mode}
        setMode={setMode}
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
        onCreate={handleCreate}
        onPickDirection={handlePickDirection}
      />
    </DesktopChrome>
  );
}

export function HomePageClient() {
  return (
    <>
      <div className="sap-layout-mobile">
        <MobileHomePageClient />
      </div>
      <div className="sap-layout-desktop">
        <DesktopHomePageClient />
      </div>
    </>
  );
}

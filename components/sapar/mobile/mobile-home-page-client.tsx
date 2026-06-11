"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_SEARCH } from "@/lib/sapar/data";
import { buildResultsHref } from "@/lib/sapar/search-params";
import type { CityId, SearchState, TripMode } from "@/lib/sapar/types";
import { useSapar } from "@/components/sapar/sapar-provider";
import { AppHeader } from "@/components/sapar/mobile/app-header";
import { CityPicker } from "@/components/sapar/mobile/city-picker";
import { MobileAppLayout } from "@/components/sapar/mobile/mobile-app-layout";
import { MobileHome } from "@/components/sapar/mobile/mobile-home";
import type { NavTabId } from "@/components/sapar/mobile/bottom-nav";

export function MobileHomePageClient() {
  const router = useRouter();
  const { lang, translation, toggleLang, flash } = useSapar();
  const [mode, setMode] = useState<TripMode>(DEFAULT_SEARCH.mode);
  const [search, setSearch] = useState<SearchState>(DEFAULT_SEARCH);
  const [cityPicker, setCityPicker] = useState<"from" | "to" | null>(null);
  const [navTab, setNavTab] = useState<NavTabId>("search");

  const scrollToTop = () => {
    const scrollElement = document.querySelector(".sap-layout-mobile .sap-scroll");

    if (scrollElement) {
      scrollElement.scrollTop = 0;
    }
  };

  const handleSearch = () => {
    router.push(buildResultsHref({ ...search, mode }));
    scrollToTop();
  };

  const handleNav = (tabId: NavTabId) => {
    setNavTab(tabId);

    if (tabId === "search") {
      router.push("/");
      scrollToTop();
      return;
    }

    if (tabId === "create") {
      flash(
        lang === "ru"
          ? "Экран «Создать поездку» — далее в макетах"
          : "«Сапар жариялау» экраны — келесі макеттерде",
      );
      return;
    }

    if (tabId === "trips") {
      flash(
        lang === "ru"
          ? "Раздел «Мои поездки» — далее"
          : "«Менің сапарларым» — келесі",
      );
      return;
    }

    flash(
      lang === "ru"
        ? "Личный кабинет — далее"
        : "Жеке кабинет — келесі",
    );
  };

  const handleCreate = () => {
    flash(
      lang === "ru"
        ? "Экран «Создать поездку» — далее в макетах"
        : "«Сапар жариялау» экраны — келесі макеттерде",
    );
  };

  return (
    <MobileAppLayout
      translation={translation}
      activeNav={navTab}
      onNav={handleNav}
      header={<AppHeader translation={translation} toggleLang={toggleLang} />}
      overlay={
        cityPicker ? (
          <CityPicker
            translation={translation}
            lang={lang}
            field={cityPicker}
            current={search[cityPicker]}
            onSelect={(cityId: CityId) => {
              setSearch((current) => {
                const otherField = cityPicker === "from" ? "to" : "from";

                if (current[otherField] === cityId) {
                  return {
                    ...current,
                    [cityPicker]: cityId,
                    [otherField]: current[cityPicker],
                  };
                }

                return { ...current, [cityPicker]: cityId };
              });
              setCityPicker(null);
            }}
            onClose={() => setCityPicker(null)}
          />
        ) : null
      }
    >
      <MobileHome
        translation={translation}
        lang={lang}
        mode={mode}
        setMode={setMode}
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
        openCity={setCityPicker}
        onCreate={handleCreate}
      />
    </MobileAppLayout>
  );
}

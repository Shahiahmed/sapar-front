"use client";

import { useRouter } from "next/navigation";
import { parseSearchParams } from "@/lib/sapar/search-params";
import { useSapar } from "@/components/sapar/sapar-provider";
import { MobileAppLayout } from "@/components/sapar/mobile/mobile-app-layout";
import { MobileResults } from "@/components/sapar/mobile/mobile-results";
import type { NavTabId } from "@/components/sapar/mobile/bottom-nav";

interface MobileResultsPageClientProps {
  searchParams: URLSearchParams;
}

export function MobileResultsPageClient({
  searchParams,
}: MobileResultsPageClientProps) {
  const router = useRouter();
  const { lang, translation, flash } = useSapar();
  const search = parseSearchParams(searchParams);

  const handleNav = (tabId: NavTabId) => {
    if (tabId === "search") {
      router.push("/");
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

  const handleBack = () => {
    router.push("/");
  };

  const handleOpenRide = () => {
    flash(
      lang === "ru"
        ? "Детали поездки и бронирование — следующий экран"
        : "Сапар мәліметі мен брондау — келесі экран",
    );
  };

  return (
    <MobileAppLayout
      translation={translation}
      activeNav="search"
      onNav={handleNav}
    >
      <MobileResults
        translation={translation}
        lang={lang}
        search={search}
        onBack={handleBack}
        onOpen={handleOpenRide}
      />
    </MobileAppLayout>
  );
}

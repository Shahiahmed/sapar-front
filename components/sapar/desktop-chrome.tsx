"use client";

import { Footer } from "@/components/sapar/footer";
import { TopNav } from "@/components/sapar/top-nav";
import { useSapar } from "@/components/sapar/sapar-provider";

interface DesktopChromeProps {
  children: React.ReactNode;
}

export function DesktopChrome({ children }: DesktopChromeProps) {
  const { lang, flash } = useSapar();

  const handleCreate = () => {
    flash(
      lang === "ru"
        ? "Экран «Создать поездку» — следующий в макетах"
        : "«Сапар жариялау» экраны — келесі макетте",
    );
  };

  return (
    <>
      <TopNav onCreate={handleCreate} />
      {children}
      <Footer />
    </>
  );
}

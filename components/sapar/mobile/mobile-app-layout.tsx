"use client";

import type { ReactNode } from "react";
import type { TranslationStrings } from "@/lib/sapar/types";
import {
  BottomNav,
  type NavTabId,
} from "@/components/sapar/mobile/bottom-nav";

interface MobileAppLayoutProps {
  translation: TranslationStrings;
  activeNav: NavTabId;
  onNav: (tabId: NavTabId) => void;
  header?: ReactNode;
  children: ReactNode;
  overlay?: ReactNode;
}

export function MobileAppLayout({
  translation,
  activeNav,
  onNav,
  header,
  children,
  overlay,
}: MobileAppLayoutProps) {
  return (
    <div className="sap-app">
      {header}
      <div className="sap-scroll">{children}</div>
      <BottomNav translation={translation} active={activeNav} onNav={onNav} />
      {overlay}
    </div>
  );
}

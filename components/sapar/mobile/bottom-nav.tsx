"use client";

import type { TranslationStrings } from "@/lib/sapar/types";
import { Ic } from "@/components/sapar/ui";

export type NavTabId = "search" | "trips" | "create" | "profile";

interface BottomNavProps {
  translation: TranslationStrings;
  active: NavTabId;
  onNav: (tabId: NavTabId) => void;
}

export function BottomNav({ translation, active, onNav }: BottomNavProps) {
  const items: Array<{
    id: NavTabId;
    label: string;
    icon: typeof Ic.search;
    primary?: boolean;
  }> = [
    { id: "search", label: translation.nav.search, icon: Ic.search },
    { id: "trips", label: translation.nav.trips, icon: Ic.box },
    { id: "create", label: translation.nav.create, icon: Ic.plus, primary: true },
    { id: "profile", label: translation.nav.profile, icon: Ic.user },
  ];

  return (
    <nav
      style={{
        display: "flex",
        background: "var(--card)",
        borderTop: "1px solid var(--border-2)",
        padding: "8px 14px max(24px, env(safe-area-inset-bottom))",
        flexShrink: 0,
        zIndex: 30,
      }}
    >
      {items.map((item) => {
        const isActive = active === item.id;
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="tap"
            onClick={() => onNav(item.id)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                onNav(item.id);
              }
            }}
          >
            {item.primary ? (
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: "var(--blue)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 6px 14px -6px var(--blue-shadow)",
                }}
              >
                <Icon s={20} c="#fff" />
              </div>
            ) : (
              <Icon s={23} c={isActive ? "var(--blue)" : "var(--muted-2)"} />
            )}
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                color: isActive ? "var(--blue)" : "var(--muted-2)",
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </nav>
  );
}

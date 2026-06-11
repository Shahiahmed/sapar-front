import type { CSSProperties, ReactNode } from "react";

interface IconProps {
  s?: number;
  c?: string;
  w?: number;
}

export const Ic = {
  pin: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 20}
      height={props.s ?? 20}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s-6.5-5.7-6.5-10.5A6.5 6.5 0 0112 4a6.5 6.5 0 016.5 6.5C18.5 15.3 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </svg>
  ),
  dot: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 20}
      height={props.s ?? 20}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.8}
    >
      <circle cx="12" cy="12" r="3.4" />
    </svg>
  ),
  cal: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 20}
      height={props.s ?? 20}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </svg>
  ),
  user: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 20}
      height={props.s ?? 20}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
    </svg>
  ),
  box: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 20}
      height={props.s ?? 20}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 8.5L12 13 3 8.5 12 4l9 4.5z" />
      <path d="M3 8.5v7L12 20l9-4.5v-7M12 13v7" />
    </svg>
  ),
  swap: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 18}
      height={props.s ?? 18}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 4v16M7 4L3.5 7.5M7 4l3.5 3.5M17 20V4M17 20l3.5-3.5M17 20l-3.5-3.5" />
    </svg>
  ),
  check: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 14}
      height={props.s ?? 14}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12.5l5 5 11-11" />
    </svg>
  ),
  shield: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 22}
      height={props.s ?? 22}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3l7 2.5v5.5c0 4.4-3 8.3-7 9.5-4-1.2-7-5.1-7-9.5V5.5L12 3z" />
      <path d="M9 12l2.2 2.2L15 10.4" />
    </svg>
  ),
  star: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 16}
      height={props.s ?? 16}
      fill={props.c ?? "currentColor"}
    >
      <path d="M12 2.5l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.4 6.2 20.4l1.1-6.45-4.7-4.6 6.5-.95L12 2.5z" />
    </svg>
  ),
  arrowR: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 18}
      height={props.s ?? 18}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  ),
  back: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 22}
      height={props.s ?? 22}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 5l-7 7 7 7" />
    </svg>
  ),
  chevR: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 18}
      height={props.s ?? 18}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  ),
  bolt: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 15}
      height={props.s ?? 15}
      fill={props.c ?? "currentColor"}
    >
      <path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10H13l0-8z" />
    </svg>
  ),
  slider: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 18}
      height={props.s ?? 18}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.9}
      strokeLinecap="round"
    >
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2.2" />
      <circle cx="8" cy="17" r="2.2" />
    </svg>
  ),
  car: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 18}
      height={props.s ?? 18}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 16.5h14M4 16.5v-3l2-5.2A2 2 0 018 7h8a2 2 0 011.9 1.3L20 13.5v3" />
      <path d="M4 16.5V19M20 16.5V19M7 13.5h10" />
      <circle cx="7.5" cy="16.5" r="0.2" />
    </svg>
  ),
  search: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 20}
      height={props.s ?? 20}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  ),
  plus: (props: IconProps) => (
    <svg
      viewBox="0 0 24 24"
      width={props.s ?? 20}
      height={props.s ?? 20}
      fill="none"
      stroke={props.c ?? "currentColor"}
      strokeWidth={props.w ?? 2}
      strokeLinecap="round"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
};

interface VerifiedBadgeProps {
  label: string;
  compact?: boolean;
}

export function VerifiedBadge({ label, compact }: VerifiedBadgeProps) {
  return (
    <span
      className="sap-verified verified"
      style={{
        padding: compact ? "2px 8px 2px 5px" : "3px 9px 3px 6px",
        fontSize: compact ? 12 : 12,
      }}
    >
      <span className="sap-verified-tick tick">
        <Ic.check s={compact ? 9 : 10} c="#fff" w={3} />
      </span>
      {label}
    </span>
  );
}

interface RatingProps {
  value: number;
  reviews?: number | null;
  size?: number;
  gap?: number;
}

export function Rating({
  value,
  reviews = null,
  size = 14,
  gap = 4,
}: RatingProps) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap }}>
      <Ic.star s={size} c="var(--gold)" />
      <b
        style={{
          fontVariantNumeric: "tabular-nums",
          fontWeight: 700,
          fontSize: size + 1,
        }}
      >
        {value.toFixed(1)}
      </b>
      {reviews != null && (
        <span style={{ color: "var(--muted)", fontSize: size - 1 }}>
          · {reviews}
        </span>
      )}
    </span>
  );
}

interface AvatarProps {
  initials: string;
  hue: number;
  size?: number;
  verified?: boolean;
}

export function Avatar({
  initials,
  hue,
  size = 52,
  verified,
}: AvatarProps) {
  return (
    <div
      style={{ position: "relative", width: size, height: size, flexShrink: 0 }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: `linear-gradient(150deg, oklch(0.74 0.09 ${hue}), oklch(0.62 0.12 ${hue}))`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontWeight: 700,
          fontSize: size * 0.36,
          letterSpacing: 0.3,
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.25)",
        }}
      >
        {initials}
      </div>
      {verified && (
        <span
          style={{
            position: "absolute",
            right: -2,
            bottom: -2,
            width: size * 0.42,
            height: size * 0.42,
            borderRadius: "50%",
            background: "var(--green)",
            border: "2.5px solid var(--card)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ic.check s={size * 0.2} c="#fff" w={3} />
        </span>
      )}
    </div>
  );
}

type ButtonVariant = "primary" | "dark" | "ghost" | "outline";
type ButtonSize = "lg" | "md" | "sm";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  full?: boolean;
  style?: CSSProperties;
  size?: ButtonSize;
}

export function Btn({
  children,
  onClick,
  variant = "primary",
  full,
  style,
  size = "lg",
}: ButtonProps) {
  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: 650,
    borderRadius: 14,
    width: full ? "100%" : undefined,
    transition:
      "transform .12s ease, background .15s ease, box-shadow .15s",
    WebkitTapHighlightColor: "transparent",
  };

  const sizes: Record<ButtonSize, CSSProperties> = {
    lg: { height: 54, fontSize: 17, padding: "0 22px" },
    md: { height: 44, fontSize: 15, padding: "0 16px" },
    sm: { height: 36, fontSize: 13.5, padding: "0 12px", borderRadius: 11 },
  };

  const variants: Record<ButtonVariant, CSSProperties> = {
    primary: {
      background: "var(--blue)",
      color: "#fff",
      boxShadow: "0 6px 16px -6px var(--blue-shadow)",
    },
    dark: { background: "var(--ink)", color: "#fff" },
    ghost: { background: "var(--blue-50)", color: "var(--blue)" },
    outline: {
      background: "var(--card)",
      color: "var(--ink)",
      boxShadow: "inset 0 0 0 1.5px var(--border)",
    },
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="sap-btn"
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
    >
      {children}
    </button>
  );
}

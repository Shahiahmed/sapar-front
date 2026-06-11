import type { Metadata, Viewport } from "next";
import { Golos_Text, Unbounded } from "next/font/google";
import { SaparShell } from "@/components/sapar/sapar-shell";
import "./globals.css";
import "./sapar-web.css";
import "./sapar-mobile.css";
import "./sapar-responsive.css";

const golosText = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SAPAR — попутные поездки и посылки между городами Казахстана",
  description:
    "Попутные поездки и доставка посылок между городами Казахстана — с доверием и безопасной оплатой.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${golosText.variable} ${unbounded.variable}`}>
      <body
        style={{
          fontFamily: 'var(--font-golos), "Golos Text", system-ui, sans-serif',
        }}
      >
        <SaparShell>{children}</SaparShell>
      </body>
    </html>
  );
}

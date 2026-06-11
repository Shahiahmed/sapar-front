"use client";

import { Ic } from "@/components/sapar/ui";
import { useSapar } from "@/components/sapar/sapar-provider";

export function Footer() {
  const { lang } = useSapar();

  const renderColumn = (title: string, links: string[]) => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
        {title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {links.map((link) => (
          <a
            key={link}
            href="#"
            style={{ fontSize: 14, color: "var(--muted)" }}
            onClick={(event) => event.preventDefault()}
          >
            {link}
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-2)",
        background: "#fff",
        padding: "52px 0 36px",
      }}
    >
      <div
        className="wrap g-footer"
        style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr 1fr 1fr",
          gap: 40,
        }}
      >
        <div>
          <div
            className="sap-logo"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 22,
            }}
          >
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: "var(--blue)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ic.car s={20} c="#fff" />
            </span>
            SAPAR
          </div>
          <p
            style={{
              fontSize: 14,
              color: "var(--muted)",
              lineHeight: 1.6,
              margin: "16px 0 0",
              maxWidth: 280,
            }}
          >
            {lang === "ru"
              ? "Попутные поездки и доставка посылок между городами Казахстана — с доверием и безопасной оплатой."
              : "Қазақстан қалалары арасында серік жол және сәлемдеме жеткізу — сеніммен әрі қауіпсіз төлеммен."}
          </p>
        </div>
        {renderColumn(
          "Сервис",
          lang === "ru"
            ? [
                "Как это работает",
                "Безопасность",
                "Стать водителем",
                "Тарифы",
              ]
            : [
                "Қалай жұмыс істейді",
                "Қауіпсіздік",
                "Жүргізуші болу",
                "Тарифтер",
              ],
        )}
        {renderColumn(
          lang === "ru" ? "Компания" : "Компания",
          lang === "ru"
            ? ["О нас", "Помощь", "Контакты", "Блог"]
            : ["Біз туралы", "Көмек", "Байланыс", "Блог"],
        )}
        {renderColumn(
          lang === "ru" ? "Документы" : "Құжаттар",
          lang === "ru"
            ? ["Условия", "Конфиденциальность", "Оплата Kaspi"]
            : ["Шарттар", "Құпиялылық", "Kaspi төлемі"],
        )}
      </div>
      <div
        className="wrap"
        style={{
          marginTop: 36,
          paddingTop: 22,
          borderTop: "1px solid var(--border-2)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <span style={{ fontSize: 13, color: "var(--muted-2)" }}>
          © 2026 SAPAR.{" "}
          {lang === "ru" ? "Все права защищены." : "Барлық құқықтар қорғалған."}
        </span>
        <span
          style={{
            fontSize: 13,
            color: "var(--muted-2)",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {lang === "ru" ? "Оплата через" : "Төлем"}{" "}
          <span
            className="kaspi-glyph"
            style={{ width: 17, height: 17, fontSize: 11 }}
          >
            ₸
          </span>{" "}
          <b style={{ color: "var(--kaspi)" }}>Kaspi</b>
        </span>
      </div>
    </footer>
  );
}

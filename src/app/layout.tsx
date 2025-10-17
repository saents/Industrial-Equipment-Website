import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Реле и Автоматика - Производство промышленного оборудования",
  description:
    "Производство и продажа промышленного низковольтного оборудования. Реле времени, реле контроля и защиты, устройства защиты, выключатели, датчики.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

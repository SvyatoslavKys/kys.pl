import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "KYS Studio — strony internetowe dla małych firm",
    template: "%s | KYS Studio",
  },
  description:
    "Projektowanie i tworzenie szybkich stron internetowych dla lokalnych firm, restauracji i małych marek.",
  keywords: [
    "strony internetowe",
    "strony dla małych firm",
    "landing page",
    "strona restauracji",
    "projektowanie stron",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}

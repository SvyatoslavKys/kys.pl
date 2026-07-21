import type { InquiryStatus } from "@/lib/types";

export const inquiryStatusLabels: Record<InquiryStatus, string> = {
  new: "Nowe",
  contacted: "Kontakt podjęty",
  closed: "Zamknięte",
};

export const projectTypeLabels: Record<string, string> = {
  "company-site": "Strona firmowa",
  "landing-page": "Landing page",
  restaurant: "Restauracja / menu",
  catalog: "Katalog produktów",
  other: "Inny pomysł",
};

export const budgetLabels: Record<string, string> = {
  "not-sure": "Jeszcze nie wiem",
  small: "Do 3 000 zł",
  medium: "3 000–6 000 zł",
  large: "Powyżej 6 000 zł",
};

export function formatDate(value: string) {
  const normalized = value.includes("T") ? value : `${value.replace(" ", "T")}Z`;
  const date = new Date(normalized);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("pl-PL", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Warsaw",
  }).format(date);
}

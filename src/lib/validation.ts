import {
  projectAccents,
  type PortfolioProjectInput,
} from "@/lib/types";

const projectTypes = new Set([
  "company-site",
  "landing-page",
  "restaurant",
  "catalog",
  "other",
]);

const budgets = new Set(["not-sure", "small", "medium", "large"]);

type InquiryInput = {
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  projectType: string;
  budget: string | null;
  message: string;
};

type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };

function recordFromUnknown(input: unknown): Record<string, unknown> | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return null;
  }

  return input as Record<string, unknown>;
}

function stringValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function optionalString(value: unknown) {
  const normalized = stringValue(value);
  return normalized.length > 0 ? normalized : null;
}

export function isHoneypotFilled(input: unknown) {
  const record = recordFromUnknown(input);
  return record ? stringValue(record.website).length > 0 : false;
}

export function validateInquiry(input: unknown): ValidationResult<InquiryInput> {
  const record = recordFromUnknown(input);

  if (!record) {
    return { ok: false, message: "Nieprawidłowe dane formularza." };
  }

  const name = stringValue(record.name);
  const company = optionalString(record.company);
  const email = stringValue(record.email).toLowerCase();
  const phone = optionalString(record.phone);
  const projectType = stringValue(record.projectType);
  const budget = optionalString(record.budget);
  const message = stringValue(record.message);

  if (name.length < 2 || name.length > 80) {
    return { ok: false, message: "Podaj imię (od 2 do 80 znaków)." };
  }

  if (company && company.length > 120) {
    return { ok: false, message: "Nazwa firmy jest zbyt długa." };
  }

  if (
    email.length > 160 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return { ok: false, message: "Podaj poprawny adres e-mail." };
  }

  if (phone && phone.length > 40) {
    return { ok: false, message: "Numer telefonu jest zbyt długi." };
  }

  if (!projectTypes.has(projectType)) {
    return { ok: false, message: "Wybierz poprawny rodzaj strony." };
  }

  if (budget && !budgets.has(budget)) {
    return { ok: false, message: "Wybierz poprawny zakres budżetu." };
  }

  if (message.length < 20 || message.length > 2000) {
    return {
      ok: false,
      message: "Opis projektu powinien mieć od 20 do 2000 znaków.",
    };
  }

  return {
    ok: true,
    data: { name, company, email, phone, projectType, budget, message },
  };
}

export function validateProjectForm(
  formData: FormData,
): ValidationResult<PortfolioProjectInput> {
  const title = stringValue(formData.get("title"));
  const slug = stringValue(formData.get("slug")).toLowerCase();
  const category = stringValue(formData.get("category"));
  const summary = stringValue(formData.get("summary"));
  const result = stringValue(formData.get("result"));
  const accent = stringValue(formData.get("accent"));
  const sortOrder = Number.parseInt(stringValue(formData.get("sortOrder")), 10);

  if (title.length < 2 || title.length > 100) {
    return { ok: false, message: "Tytuł powinien mieć od 2 do 100 znaków." };
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 100) {
    return {
      ok: false,
      message: "Slug może zawierać małe litery, cyfry i pojedyncze myślniki.",
    };
  }

  if (category.length < 2 || category.length > 80) {
    return { ok: false, message: "Kategoria powinna mieć od 2 do 80 znaków." };
  }

  if (summary.length < 10 || summary.length > 400) {
    return { ok: false, message: "Opis powinien mieć od 10 do 400 znaków." };
  }

  if (result.length < 2 || result.length > 120) {
    return { ok: false, message: "Rezultat powinien mieć od 2 do 120 znaków." };
  }

  if (!projectAccents.includes(accent as (typeof projectAccents)[number])) {
    return { ok: false, message: "Wybierz poprawny wariant kolorystyczny." };
  }

  if (!Number.isInteger(sortOrder) || sortOrder < 0 || sortOrder > 999) {
    return { ok: false, message: "Kolejność musi być liczbą od 0 do 999." };
  }

  return {
    ok: true,
    data: {
      title,
      slug,
      category,
      summary,
      result,
      accent: accent as PortfolioProjectInput["accent"],
      published: formData.get("published") === "on",
      sortOrder,
    },
  };
}

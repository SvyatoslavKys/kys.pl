"use client";

import { FormEvent, useState } from "react";

type FormStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const inputClassName =
  "min-h-12 w-full rounded-xl border border-ink/15 bg-white px-4 text-sm outline-none transition placeholder:text-ink/35 focus:border-cobalt focus:ring-4 focus:ring-cobalt/10";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ state: "sending" });

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Nie udało się wysłać formularza.");
      }

      form.reset();
      setStatus({
        state: "success",
        message: result.message ?? "Dziękuję! Wrócę z odpowiedzią tak szybko, jak to możliwe.",
      });
    } catch (error) {
      setStatus({
        state: "error",
        message: error instanceof Error ? error.message : "Coś poszło nie tak. Spróbuj ponownie.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-bold">
          <span>Imię *</span>
          <input name="name" type="text" autoComplete="name" required maxLength={80} className={inputClassName} placeholder="Jak masz na imię?" />
        </label>
        <label className="space-y-2 text-sm font-bold">
          <span>Firma</span>
          <input name="company" type="text" autoComplete="organization" maxLength={120} className={inputClassName} placeholder="Nazwa firmy" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-bold">
          <span>E-mail *</span>
          <input name="email" type="email" autoComplete="email" required maxLength={160} className={inputClassName} placeholder="kontakt@firma.pl" />
        </label>
        <label className="space-y-2 text-sm font-bold">
          <span>Telefon</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} className={inputClassName} placeholder="Opcjonalnie" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-bold">
          <span>Jaka strona?</span>
          <select name="projectType" className={inputClassName} defaultValue="company-site">
            <option value="company-site">Strona firmowa</option>
            <option value="landing-page">Landing page</option>
            <option value="restaurant">Restauracja / menu</option>
            <option value="catalog">Katalog produktów</option>
            <option value="other">Inny pomysł</option>
          </select>
        </label>
        <label className="space-y-2 text-sm font-bold">
          <span>Planowany budżet</span>
          <select name="budget" className={inputClassName} defaultValue="not-sure">
            <option value="not-sure">Jeszcze nie wiem</option>
            <option value="small">Do 3 000 zł</option>
            <option value="medium">3 000–6 000 zł</option>
            <option value="large">Powyżej 6 000 zł</option>
          </select>
        </label>
      </div>

      <label className="space-y-2 text-sm font-bold">
        <span>Kilka słów o projekcie *</span>
        <textarea
          name="message"
          required
          minLength={20}
          maxLength={2000}
          rows={5}
          className="w-full resize-y rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-ink/35 focus:border-cobalt focus:ring-4 focus:ring-cobalt/10"
          placeholder="Czym zajmuje się firma i w czym strona ma pomóc?"
        />
      </label>

      <label className="sr-only" aria-hidden="true">
        Nie wypełniaj tego pola
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-ink/45">
          Wysyłając formularz, przekazujesz dane wyłącznie w celu odpowiedzi na zapytanie.
        </p>
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="min-h-13 rounded-full bg-ink px-7 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-cobalt disabled:cursor-wait disabled:opacity-60"
        >
          {status.state === "sending" ? "Wysyłanie…" : "Wyślij zapytanie ↗"}
        </button>
      </div>

      {status.state === "success" || status.state === "error" ? (
        <p
          role="status"
          className={`rounded-xl px-4 py-3 text-sm font-semibold ${
            status.state === "success" ? "bg-[#dff6c4] text-[#294516]" : "bg-[#ffe1dc] text-[#7d2114]"
          }`}
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}

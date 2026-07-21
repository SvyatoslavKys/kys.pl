"use client";

import { useActionState } from "react";

import {
  createProjectAction,
  updateProjectAction,
} from "@/app/admin/actions";
import type { PortfolioProject } from "@/lib/types";

type ProjectFormProps = {
  mode: "create" | "edit";
  project?: PortfolioProject;
};

const inputClassName =
  "min-h-12 w-full rounded-xl border border-ink/15 bg-white px-4 text-sm outline-none transition focus:border-cobalt focus:ring-4 focus:ring-cobalt/10";

export function ProjectForm({ mode, project }: ProjectFormProps) {
  const selectedAction = mode === "create" ? createProjectAction : updateProjectAction;
  const [state, formAction, pending] = useActionState(selectedAction, { error: null });

  return (
    <form action={formAction} className="mt-8 space-y-6 rounded-[1.5rem] border border-ink/10 bg-paper p-5 sm:p-8">
      {project ? <input type="hidden" name="id" value={project.id} /> : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-bold">
          <span>Nazwa projektu *</span>
          <input name="title" required minLength={2} maxLength={100} defaultValue={project?.title} className={inputClassName} placeholder="np. Oliva" />
        </label>
        <label className="space-y-2 text-sm font-bold">
          <span>Slug *</span>
          <input name="slug" required maxLength={100} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" defaultValue={project?.slug} className={inputClassName} placeholder="np. oliva" />
          <span className="block text-xs font-normal text-ink/40">Małe litery, cyfry i myślniki.</span>
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-bold">
          <span>Kategoria *</span>
          <input name="category" required minLength={2} maxLength={80} defaultValue={project?.category} className={inputClassName} placeholder="np. Restauracja" />
        </label>
        <label className="space-y-2 text-sm font-bold">
          <span>Rezultat / oznaczenie *</span>
          <input name="result" required minLength={2} maxLength={120} defaultValue={project?.result ?? "Koncepcja demonstracyjna"} className={inputClassName} placeholder="np. Koncepcja demonstracyjna" />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-bold">
        <span>Krótki opis *</span>
        <textarea name="summary" required minLength={10} maxLength={400} rows={4} defaultValue={project?.summary} className="w-full resize-y rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm leading-6 outline-none transition focus:border-cobalt focus:ring-4 focus:ring-cobalt/10" placeholder="Co powstało i w czym pomaga firmie?" />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-bold">
          <span>Kolor karty</span>
          <select name="accent" defaultValue={project?.accent ?? "blue"} className={inputClassName}>
            <option value="forest">Zielony — gastronomia</option>
            <option value="pink">Różowy — kwiaty</option>
            <option value="blue">Niebieski — usługi</option>
          </select>
        </label>
        <label className="space-y-2 text-sm font-bold">
          <span>Kolejność</span>
          <input name="sortOrder" type="number" min={0} max={999} required defaultValue={project?.sort_order ?? 100} className={inputClassName} />
          <span className="block text-xs font-normal text-ink/40">Mniejsza liczba pojawia się wcześniej.</span>
        </label>
      </div>

      <label className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white p-4 text-sm font-bold">
        <input name="published" type="checkbox" defaultChecked={project ? project.published === 1 : true} className="size-5 accent-cobalt" />
        Pokaż projekt na stronie głównej
      </label>

      {state.error ? (
        <p role="alert" className="rounded-xl bg-[#ffe1dc] px-4 py-3 text-sm font-semibold text-[#7d2114]">
          {state.error}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:justify-end">
        <a href="/admin/portfolio" className="min-h-12 rounded-xl border border-ink/15 px-6 py-3 text-center text-sm font-black hover:bg-white">
          Anuluj
        </a>
        <button type="submit" disabled={pending} className="min-h-12 rounded-xl bg-ink px-7 text-sm font-black text-white transition hover:bg-cobalt disabled:cursor-wait disabled:opacity-60">
          {pending ? "Zapisywanie…" : mode === "create" ? "Dodaj projekt" : "Zapisz zmiany"}
        </button>
      </div>
    </form>
  );
}

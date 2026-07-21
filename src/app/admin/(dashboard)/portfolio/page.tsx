import Link from "next/link";

import { listAllProjects } from "@/lib/data/portfolio";
import { formatDate } from "@/lib/presenters";

export default async function AdminPortfolioPage() {
  const projects = await listAllProjects();

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-cobalt">Treści strony</p>
          <h1 className="mt-2 text-4xl font-black tracking-[-0.045em] sm:text-5xl">Portfolio</h1>
          <p className="mt-3 text-ink/55">Te projekty zasilają sekcję „Kierunki” na stronie głównej.</p>
        </div>
        <Link href="/admin/portfolio/new" className="rounded-full bg-ink px-6 py-3 text-center text-sm font-black text-white transition hover:bg-cobalt">
          + Dodaj projekt
        </Link>
      </div>

      <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white">
        {projects.map((project) => (
          <article key={project.id} className="grid gap-4 border-b border-ink/10 p-5 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
            <div className="flex items-start gap-4">
              <span className={`mt-1 size-4 shrink-0 rounded-full ${project.accent === "forest" ? "bg-[#31513e]" : project.accent === "pink" ? "bg-[#e94e77]" : "bg-cobalt"}`} />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-black">{project.title}</h2>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${project.published ? "bg-[#e0f6b8] text-[#314414]" : "bg-ink/5 text-ink/45"}`}>
                    {project.published ? "Opublikowany" : "Szkic"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink/50">{project.category} · kolejność {project.sort_order}</p>
                <p className="mt-2 line-clamp-1 text-sm text-ink/65">{project.summary}</p>
                <p className="mt-2 text-xs text-ink/30">Aktualizacja: {formatDate(project.updated_at)}</p>
              </div>
            </div>
            <Link href={`/admin/portfolio/${project.id}/edit`} className="rounded-xl border border-ink/15 px-5 py-2.5 text-center text-sm font-black transition hover:border-cobalt hover:text-cobalt">
              Edytuj
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

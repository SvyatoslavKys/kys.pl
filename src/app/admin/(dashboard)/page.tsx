import Link from "next/link";

import { getInquiryCounts, listInquiries } from "@/lib/data/inquiries";
import { listAllProjects } from "@/lib/data/portfolio";
import { formatDate, inquiryStatusLabels } from "@/lib/presenters";

export default async function AdminDashboardPage() {
  const [counts, latestInquiries, projects] = await Promise.all([
    getInquiryCounts(),
    listInquiries(5),
    listAllProjects(),
  ]);

  const stats = [
    { label: "Wszystkie zapytania", value: counts.total, color: "bg-white" },
    { label: "Nowe", value: counts.new, color: "bg-lime" },
    { label: "Projekty w portfolio", value: projects.length, color: "bg-[#d9defb]" },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-cobalt">Panel</p>
          <h1 className="mt-2 text-4xl font-black tracking-[-0.045em] sm:text-5xl">Dzień dobry.</h1>
          <p className="mt-3 text-ink/55">Tu znajdziesz najważniejsze informacje ze strony.</p>
        </div>
        <Link href="/admin/portfolio/new" className="rounded-full bg-ink px-6 py-3 text-center text-sm font-black text-white transition hover:bg-cobalt">
          + Dodaj projekt
        </Link>
      </div>

      <section className="mt-10 grid gap-4 sm:grid-cols-3" aria-label="Podsumowanie">
        {stats.map((stat) => (
          <article key={stat.label} className={`rounded-[1.5rem] border border-ink/10 p-6 ${stat.color}`}>
            <p className="text-sm font-bold text-ink/50">{stat.label}</p>
            <p className="mt-8 text-5xl font-black tracking-[-0.06em]">{stat.value}</p>
          </article>
        ))}
      </section>

      <section className="mt-8 overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <div>
            <h2 className="text-xl font-black">Najnowsze zapytania</h2>
            <p className="mt-1 text-sm text-ink/45">Ostatnie wiadomości z formularza.</p>
          </div>
          <Link href="/admin/inquiries" className="text-sm font-black text-cobalt hover:underline">
            Wszystkie →
          </Link>
        </div>

        {latestInquiries.length > 0 ? (
          <div className="divide-y divide-ink/10">
            {latestInquiries.map((inquiry) => (
              <article key={inquiry.id} className="grid gap-3 px-6 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <p className="font-black">
                    {inquiry.name}
                    {inquiry.company ? <span className="font-medium text-ink/45"> · {inquiry.company}</span> : null}
                  </p>
                  <p className="mt-1 line-clamp-1 text-sm text-ink/55">{inquiry.message}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs font-black uppercase tracking-wider text-cobalt">
                    {inquiryStatusLabels[inquiry.status]}
                  </p>
                  <p className="mt-1 text-xs text-ink/35">{formatDate(inquiry.created_at)}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="px-6 py-12 text-center text-sm text-ink/45">Nie ma jeszcze żadnych zapytań.</p>
        )}
      </section>
    </div>
  );
}

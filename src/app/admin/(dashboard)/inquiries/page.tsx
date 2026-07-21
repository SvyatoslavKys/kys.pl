import { updateInquiryStatusAction } from "@/app/admin/actions";
import { listInquiries } from "@/lib/data/inquiries";
import {
  budgetLabels,
  formatDate,
  inquiryStatusLabels,
  projectTypeLabels,
} from "@/lib/presenters";
import { inquiryStatuses } from "@/lib/types";

export default async function AdminInquiriesPage() {
  const inquiries = await listInquiries();

  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-cobalt">Zgłoszenia</p>
      <h1 className="mt-2 text-4xl font-black tracking-[-0.045em] sm:text-5xl">Zapytania klientów</h1>
      <p className="mt-3 text-ink/55">Formularz ze strony zapisuje wiadomości właśnie tutaj.</p>

      <div className="mt-10 space-y-4">
        {inquiries.length > 0 ? (
          inquiries.map((inquiry) => (
            <article key={inquiry.id} className="rounded-[1.5rem] border border-ink/10 bg-white p-5 sm:p-7">
              <div className="flex flex-col gap-5 border-b border-ink/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-xl font-black">{inquiry.name}</h2>
                  <p className="mt-1 text-sm text-ink/50">
                    {inquiry.company ?? "Bez nazwy firmy"} · {formatDate(inquiry.created_at)}
                  </p>
                </div>
                <form action={updateInquiryStatusAction} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={inquiry.id} />
                  <label className="sr-only" htmlFor={`status-${inquiry.id}`}>Status zapytania</label>
                  <select
                    id={`status-${inquiry.id}`}
                    name="status"
                    defaultValue={inquiry.status}
                    className="min-h-10 rounded-xl border border-ink/15 bg-paper px-3 text-sm font-bold"
                  >
                    {inquiryStatuses.map((status) => (
                      <option key={status} value={status}>{inquiryStatusLabels[status]}</option>
                    ))}
                  </select>
                  <button type="submit" className="min-h-10 rounded-xl bg-ink px-4 text-xs font-black text-white hover:bg-cobalt">
                    Zapisz
                  </button>
                </form>
              </div>

              <div className="grid gap-6 pt-5 lg:grid-cols-[1fr_260px]">
                <p className="whitespace-pre-wrap leading-7 text-ink/75">{inquiry.message}</p>
                <dl className="space-y-3 rounded-xl bg-paper p-4 text-sm">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-ink/35">E-mail</dt>
                    <dd className="mt-1 break-all font-semibold"><a href={`mailto:${inquiry.email}`} className="hover:text-cobalt">{inquiry.email}</a></dd>
                  </div>
                  {inquiry.phone ? (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-ink/35">Telefon</dt>
                      <dd className="mt-1 font-semibold"><a href={`tel:${inquiry.phone}`} className="hover:text-cobalt">{inquiry.phone}</a></dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-ink/35">Typ strony</dt>
                    <dd className="mt-1 font-semibold">{projectTypeLabels[inquiry.project_type] ?? inquiry.project_type}</dd>
                  </div>
                  {inquiry.budget ? (
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-ink/35">Budżet</dt>
                      <dd className="mt-1 font-semibold">{budgetLabels[inquiry.budget] ?? inquiry.budget}</dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-[1.5rem] border border-dashed border-ink/20 bg-white/50 px-6 py-16 text-center text-ink/45">
            Nie ma jeszcze żadnych zapytań.
          </div>
        )}
      </div>
    </div>
  );
}

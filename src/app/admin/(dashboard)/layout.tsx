import Link from "next/link";

import { logoutAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth/session";

export default async function AdminDashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-[#ebe7dc] text-ink lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-ink/10 bg-ink p-5 text-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:p-7">
        <div className="flex items-center justify-between lg:block">
          <Link href="/admin" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-lime text-sm font-black text-ink">
              K
            </span>
            <span className="text-sm font-black uppercase tracking-[0.12em]">KYS Admin</span>
          </Link>
          <Link href="/" className="text-xs font-bold text-white/45 transition hover:text-white lg:hidden">
            Strona ↗
          </Link>
        </div>

        <nav aria-label="Panel administracyjny" className="mt-6 flex gap-2 overflow-x-auto lg:mt-12 lg:flex-col">
          <Link href="/admin" className="whitespace-nowrap rounded-xl px-4 py-3 text-sm font-bold text-white/70 transition hover:bg-white/10 hover:text-white">
            Pulpit
          </Link>
          <Link href="/admin/inquiries" className="whitespace-nowrap rounded-xl px-4 py-3 text-sm font-bold text-white/70 transition hover:bg-white/10 hover:text-white">
            Zapytania
          </Link>
          <Link href="/admin/portfolio" className="whitespace-nowrap rounded-xl px-4 py-3 text-sm font-bold text-white/70 transition hover:bg-white/10 hover:text-white">
            Portfolio
          </Link>
        </nav>

        <div className="mt-6 hidden border-t border-white/10 pt-6 lg:absolute lg:inset-x-7 lg:bottom-7 lg:block">
          <Link href="/" className="block rounded-xl px-4 py-3 text-sm font-bold text-white/55 transition hover:bg-white/10 hover:text-white">
            Zobacz stronę ↗
          </Link>
          <form action={logoutAction}>
            <button type="submit" className="w-full rounded-xl px-4 py-3 text-left text-sm font-bold text-white/55 transition hover:bg-white/10 hover:text-white">
              Wyloguj się
            </button>
          </form>
        </div>
      </aside>

      <main className="min-w-0 p-5 sm:p-8 lg:p-12">{children}</main>
    </div>
  );
}

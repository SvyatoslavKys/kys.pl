import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginForm } from "@/app/admin/login/login-form";
import { isAdmin } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Logowanie do panelu",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="grid min-h-screen place-items-center bg-[#e9e5da] px-5 py-12">
      <section className="w-full max-w-md rounded-[2rem] border border-ink/10 bg-paper p-7 shadow-[0_30px_80px_rgba(28,26,20,0.14)] sm:p-10">
        <Link href="/" className="inline-flex items-center gap-3" aria-label="Wróć na stronę główną">
          <span className="grid size-10 place-items-center rounded-full bg-ink text-sm font-black text-lime">
            K
          </span>
          <span className="text-sm font-black uppercase tracking-[0.12em]">KYS Studio</span>
        </Link>
        <p className="mt-10 text-xs font-black uppercase tracking-[0.16em] text-cobalt">
          Panel administracyjny
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.045em]">Dobrze Cię widzieć.</h1>
        <p className="mt-3 leading-7 text-ink/60">
          Zaloguj się, aby zobaczyć zapytania i edytować realizacje.
        </p>
        <LoginForm />
        <p className="mt-6 text-center text-xs leading-5 text-ink/40">
          Hasło jest przechowywane jako Cloudflare Secret i nie trafia do kodu.
        </p>
      </section>
    </main>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 px-5 backdrop-blur-xl sm:px-8 lg:px-12">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between">
        <a href="#top" aria-label="KYS Studio — strona główna" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-ink text-sm font-black text-lime">
            K
          </span>
          <span className="text-sm font-black uppercase leading-tight tracking-[0.12em]">
            KYS
            <span className="block text-[9px] tracking-[0.22em] text-ink/45">Studio web</span>
          </span>
        </a>

        <nav aria-label="Główna nawigacja" className="hidden items-center gap-7 md:flex">
          <a href="#uslugi" className="text-sm font-bold text-ink/65 transition hover:text-ink">
            Usługi
          </a>
          <a href="#realizacje" className="text-sm font-bold text-ink/65 transition hover:text-ink">
            Realizacje
          </a>
          <a href="#proces" className="text-sm font-bold text-ink/65 transition hover:text-ink">
            Proces
          </a>
        </nav>

        <a
          href="#kontakt"
          className="rounded-full bg-cobalt px-5 py-3 text-xs font-black uppercase tracking-[0.08em] text-white transition hover:-translate-y-0.5 hover:bg-ink"
        >
          Porozmawiajmy
        </a>
      </div>
    </header>
  );
}

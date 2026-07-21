export function SiteFooter() {
  return (
    <footer className="px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 border-t border-ink/15 pt-8 text-sm text-ink/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} KYS Studio. Strony dla małych firm.</p>
        <div className="flex gap-6 font-semibold">
          <a href="mailto:hello@kys.pl" className="transition hover:text-ink">
            hello@kys.pl
          </a>
          <a href="#top" className="transition hover:text-ink">
            Do góry ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

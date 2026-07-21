import { ContactForm } from "@/components/marketing/contact-form";
import { PortfolioSection } from "@/components/marketing/portfolio-section";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { services, steps } from "@/lib/site-content";

export const dynamic = "force-dynamic";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
      <path
        d="M5 12h14m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none">
      <path
        d="m4.5 10.5 3.25 3.25L15.5 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      <SiteHeader />

      <main>
        <section className="relative border-b border-ink/15 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-12 lg:pb-28">
          <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]" />
          <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div>
              <p className="mb-7 inline-flex items-center gap-3 rounded-full border border-ink/15 bg-paper/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] backdrop-blur">
                <span className="size-2 rounded-full bg-coral shadow-[0_0_0_5px_rgba(255,107,74,0.14)]" />
                Strony dla małych firm
              </p>

              <h1 className="max-w-4xl text-balance text-[clamp(3.25rem,7.2vw,7.8rem)] font-black leading-[0.86] tracking-[-0.075em]">
                Twój biznes.
                <span className="block text-cobalt">Dobrze pokazany.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-ink/70 sm:text-xl">
                Projektuję szybkie i proste strony, które pomagają lokalnym markom
                wyglądać profesjonalnie, zdobywać klientów i oszczędzać czas.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#kontakt"
                  className="button-primary group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-ink px-7 text-sm font-bold text-paper"
                >
                  Opowiedz o swoim pomyśle
                  <span className="transition-transform group-hover:translate-x-1">
                    <ArrowIcon />
                  </span>
                </a>
                <a
                  href="#realizacje"
                  className="inline-flex min-h-14 items-center justify-center rounded-full border border-ink/20 bg-paper/60 px-7 text-sm font-bold transition hover:border-ink hover:bg-white"
                >
                  Zobacz przykłady
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-ink/65">
                {[
                  "Jasny zakres prac",
                  "Responsywny projekt",
                  "Wsparcie po wdrożeniu",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span className="text-cobalt">
                      <CheckIcon />
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] lg:mx-0">
              <div className="absolute -left-8 top-20 hidden -rotate-6 rounded-full bg-lime px-5 py-3 text-sm font-black shadow-lg md:block">
                prosto ✦ szybko
              </div>

              <div className="browser-card rotate-[1.5deg] overflow-hidden rounded-[2rem] border border-ink/15 bg-[#fffaf0] p-3 shadow-[0_35px_80px_rgba(28,26,20,0.18)]">
                <div className="flex items-center gap-2 px-3 py-2.5">
                  <span className="size-2.5 rounded-full bg-coral" />
                  <span className="size-2.5 rounded-full bg-[#f7c95c]" />
                  <span className="size-2.5 rounded-full bg-[#7ccf8a]" />
                  <span className="ml-3 h-6 flex-1 rounded-full bg-ink/[0.06]" />
                </div>

                <div className="relative overflow-hidden rounded-[1.35rem] bg-[#25352b] text-white">
                  <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,#fff_0,transparent_28%),radial-gradient(circle_at_80%_70%,#ffa458_0,transparent_30%)]" />
                  <div className="relative p-6 sm:p-9">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-white/65">
                      <span>Oliva</span>
                      <span>Menu · Rezerwacje</span>
                    </div>
                    <p className="mt-16 font-serif text-5xl leading-none sm:text-7xl">
                      Smak prostych
                      <br />
                      chwil.
                    </p>
                    <div className="mt-9 flex items-end justify-between gap-5">
                      <p className="max-w-48 text-sm leading-6 text-white/65">
                        Sezonowa kuchnia, lokalne składniki i stół, przy którym chce
                        się zostać dłużej.
                      </p>
                      <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#ffb86b] text-ink sm:size-20">
                        <ArrowIcon />
                      </span>
                    </div>
                  </div>
                  <div className="relative grid grid-cols-3 gap-px bg-white/15">
                    {[
                      ["12+", "dań"],
                      ["4.9", "ocena"],
                      ["2 min", "rezerwacja"],
                    ].map(([value, label]) => (
                      <div key={label} className="bg-[#25352b] px-3 py-5 text-center">
                        <p className="text-xl font-black sm:text-2xl">{value}</p>
                        <p className="mt-1 text-[10px] uppercase tracking-wider text-white/50">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-4 rotate-3 rounded-2xl border border-ink/10 bg-white px-5 py-4 shadow-xl sm:right-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">
                  Cel strony
                </p>
                <p className="mt-1 text-lg font-black">Więcej rezerwacji ↗</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink/15 bg-ink py-5 text-paper">
          <div className="marquee flex min-w-max items-center gap-8 text-sm font-bold uppercase tracking-[0.18em]">
            {[...Array(2)].flatMap((_, group) =>
              [
                "Strony wizytówki",
                "Landing pages",
                "Menu restauracji",
                "Formularze rezerwacji",
                "Opieka nad stroną",
              ].map((item) => (
                <span key={`${group}-${item}`} className="flex items-center gap-8">
                  {item}
                  <span className="text-lime">✦</span>
                </span>
              )),
            )}
          </div>
        </section>

        <section id="uslugi" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
              <p className="section-label">01 / Usługi</p>
              <div>
                <h2 className="max-w-4xl text-balance text-4xl font-black leading-[0.98] tracking-[-0.045em] sm:text-6xl">
                  Tyle technologii, ile naprawdę potrzebuje Twój biznes.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/65">
                  Bez zbędnych funkcji i skomplikowanego języka. Najpierw ustalamy
                  cel, potem dobieramy rozwiązanie.
                </p>
              </div>
            </div>

            <div className="mt-14 grid gap-4 lg:grid-cols-3">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className="service-card group flex min-h-[360px] flex-col rounded-[1.75rem] border border-ink/15 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(28,26,20,0.1)] sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-ink/35">0{index + 1}</span>
                    <span className={`size-3 rounded-full ${service.dotClass}`} />
                  </div>
                  <h3 className="mt-14 text-3xl font-black tracking-[-0.035em]">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-7 text-ink/65">{service.description}</p>
                  <ul className="mt-auto space-y-2.5 pt-9 text-sm font-semibold">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <span className="text-cobalt">↗</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PortfolioSection />

        <section id="proces" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
              <p className="section-label">03 / Jak pracuję</p>
              <div>
                <h2 className="max-w-4xl text-balance text-4xl font-black leading-[0.98] tracking-[-0.045em] sm:text-6xl">
                  Od pierwszej rozmowy do gotowej strony — bez chaosu.
                </h2>

                <div className="mt-14 border-t border-ink/15">
                  {steps.map((step, index) => (
                    <article
                      key={step.title}
                      className="grid gap-4 border-b border-ink/15 py-7 sm:grid-cols-[70px_220px_1fr] sm:items-start sm:py-9"
                    >
                      <span className="text-sm font-black text-cobalt">0{index + 1}</span>
                      <h3 className="text-xl font-black">{step.title}</h3>
                      <p className="max-w-xl leading-7 text-ink/65">{step.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="kontakt" className="scroll-mt-24 px-5 pb-5 sm:px-8 sm:pb-8 lg:px-12 lg:pb-12">
          <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] bg-cobalt text-white sm:rounded-[3rem]">
            <div className="grid lg:grid-cols-[0.86fr_1.14fr]">
              <div className="relative overflow-hidden p-7 sm:p-12 lg:p-16">
                <div className="absolute -bottom-48 -left-32 size-[430px] rounded-full border-[65px] border-lime/90" />
                <p className="text-xs font-black uppercase tracking-[0.18em] text-white/60">
                  04 / Kontakt
                </p>
                <h2 className="relative mt-8 max-w-xl text-balance text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-7xl">
                  Masz pomysł?
                  <span className="block text-lime">Porozmawiajmy.</span>
                </h2>
                <p className="relative mt-7 max-w-md text-lg leading-8 text-white/70">
                  Napisz kilka zdań o firmie i celu strony. Odpowiem z propozycją
                  następnego kroku — bez zobowiązań.
                </p>
                <div className="relative mt-12 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/50">
                    Wolisz e-mail?
                  </p>
                  <a href="mailto:hello@kys.pl" className="mt-2 inline-block text-xl font-black hover:text-lime">
                    hello@kys.pl ↗
                  </a>
                </div>
              </div>
              <div className="bg-[#f7f4eb] p-6 text-ink sm:p-10 lg:p-14">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

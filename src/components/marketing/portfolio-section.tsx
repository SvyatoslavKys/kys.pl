import { exampleProjects } from "@/lib/site-content";
import { listPublishedProjects } from "@/lib/data/portfolio";
import type { ProjectAccent } from "@/lib/types";

const projectVisuals = {
  forest: {
    card: "bg-[#203329] text-white",
    accent: "bg-[#ffb76a] text-ink",
    label: "Kuchnia sezonowa",
  },
  pink: {
    card: "bg-[#f3b7c4] text-[#46252c]",
    accent: "bg-[#e94e77] text-white",
    label: "Kwiaty na dziś",
  },
  blue: {
    card: "bg-[#d6ddf7] text-[#172252]",
    accent: "bg-[#2338a0] text-white",
    label: "Dobre wnętrza",
  },
} as const;

export async function PortfolioSection() {
  let projects: Array<{
    slug: string;
    title: string;
    category: string;
    summary: string;
    result: string;
    accent: ProjectAccent;
  }> = [...exampleProjects];

  try {
    const databaseProjects = await listPublishedProjects();
    if (databaseProjects.length > 0) projects = databaseProjects;
  } catch (error) {
    console.error("Portfolio fallback is being used", error);
  }

  return (
    <section id="realizacje" className="scroll-mt-24 bg-ink px-5 py-20 text-paper sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-paper/45">
            02 / Kierunki
          </p>
          <div>
            <h2 className="max-w-4xl text-balance text-4xl font-black leading-[0.98] tracking-[-0.045em] sm:text-6xl">
              Każda firma jest inna. Strona też powinna.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-paper/60">
              Poniżej są koncepcje demonstracyjne — pokazują możliwe kierunki, a nie
              udają zrealizowanych zleceń.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => {
            const visual = projectVisuals[project.accent];

            return (
              <article key={project.slug} className="group">
                <div
                  className={`relative aspect-[4/4.8] overflow-hidden rounded-[1.75rem] p-6 transition duration-500 group-hover:-translate-y-1 ${visual.card}`}
                >
                  <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.16em] opacity-60">
                    <span>0{index + 1} / Demo</span>
                    <span>{project.category}</span>
                  </div>

                  <div className="absolute inset-x-6 top-[24%]">
                    <p className="font-serif text-[clamp(3rem,5vw,5.2rem)] leading-[0.86] tracking-[-0.06em]">
                      {project.title}
                    </p>
                    <p className="mt-4 max-w-[240px] text-sm leading-6 opacity-65">
                      {visual.label}. Wyraźna oferta i prosty następny krok.
                    </p>
                  </div>

                  <div className="absolute -bottom-8 -right-7 size-44 rounded-full border-[34px] border-current opacity-10 transition-transform duration-500 group-hover:scale-110" />
                  <span
                    className={`absolute bottom-6 right-6 grid size-14 place-items-center rounded-full text-lg transition-transform duration-300 group-hover:rotate-12 ${visual.accent}`}
                  >
                    ↗
                  </span>
                </div>

                <div className="px-2 pt-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-black">{project.title}</h3>
                    <span className="text-xs font-bold uppercase tracking-wider text-lime">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-3 leading-7 text-paper/55">{project.summary}</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-paper/35">
                    {project.result}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

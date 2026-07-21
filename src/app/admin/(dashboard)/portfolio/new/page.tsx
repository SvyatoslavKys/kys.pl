import { ProjectForm } from "@/app/admin/(dashboard)/portfolio/project-form";

export default function NewPortfolioProjectPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-cobalt">Portfolio</p>
      <h1 className="mt-2 text-4xl font-black tracking-[-0.045em]">Nowy projekt</h1>
      <p className="mt-3 text-ink/55">Po publikacji karta pojawi się na stronie głównej.</p>
      <ProjectForm mode="create" />
    </div>
  );
}

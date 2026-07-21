import { notFound } from "next/navigation";

import { ProjectForm } from "@/app/admin/(dashboard)/portfolio/project-form";
import { getProjectById } from "@/lib/data/portfolio";

export default async function EditPortfolioProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-cobalt">Portfolio</p>
      <h1 className="mt-2 text-4xl font-black tracking-[-0.045em]">Edytuj: {project.title}</h1>
      <p className="mt-3 text-ink/55">Zmiany w opublikowanej karcie będą widoczne od razu.</p>
      <ProjectForm mode="edit" project={project} />
    </div>
  );
}

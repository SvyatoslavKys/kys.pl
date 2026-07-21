import "server-only";

import { getDb } from "@/lib/cloudflare";
import { requireAdmin } from "@/lib/auth/session";
import type { PortfolioProject, PortfolioProjectInput } from "@/lib/types";

const projectColumns = `
  id, slug, title, category, summary, result, accent,
  published, sort_order, created_at, updated_at
`;

export async function listPublishedProjects() {
  const response = await getDb()
    .prepare(
      `SELECT ${projectColumns}
      FROM portfolio_projects
      WHERE published = 1
      ORDER BY sort_order ASC, created_at DESC`,
    )
    .all<PortfolioProject>();

  return response.results;
}

export async function listAllProjects() {
  await requireAdmin();

  const response = await getDb()
    .prepare(
      `SELECT ${projectColumns}
      FROM portfolio_projects
      ORDER BY sort_order ASC, created_at DESC`,
    )
    .all<PortfolioProject>();

  return response.results;
}

export async function getProjectById(id: string) {
  await requireAdmin();

  return getDb()
    .prepare(`SELECT ${projectColumns} FROM portfolio_projects WHERE id = ?`)
    .bind(id)
    .first<PortfolioProject>();
}

export async function createProject(id: string, project: PortfolioProjectInput) {
  await requireAdmin();

  return getDb()
    .prepare(
      `INSERT INTO portfolio_projects (
        id, slug, title, category, summary, result, accent, published, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      id,
      project.slug,
      project.title,
      project.category,
      project.summary,
      project.result,
      project.accent,
      project.published ? 1 : 0,
      project.sortOrder,
    )
    .run();
}

export async function updateProject(id: string, project: PortfolioProjectInput) {
  await requireAdmin();

  return getDb()
    .prepare(
      `UPDATE portfolio_projects SET
        slug = ?,
        title = ?,
        category = ?,
        summary = ?,
        result = ?,
        accent = ?,
        published = ?,
        sort_order = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?`,
    )
    .bind(
      project.slug,
      project.title,
      project.category,
      project.summary,
      project.result,
      project.accent,
      project.published ? 1 : 0,
      project.sortOrder,
      id,
    )
    .run();
}

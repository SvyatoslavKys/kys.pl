import "server-only";

import { getDb } from "@/lib/cloudflare";
import { requireAdmin } from "@/lib/auth/session";
import type { Inquiry, InquiryStatus } from "@/lib/types";

type NewInquiry = {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  projectType: string;
  budget: string | null;
  message: string;
};

export async function createInquiry(inquiry: NewInquiry) {
  return getDb()
    .prepare(
      `INSERT INTO inquiries (
        id, name, company, email, phone, project_type, budget, message
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      inquiry.id,
      inquiry.name,
      inquiry.company,
      inquiry.email,
      inquiry.phone,
      inquiry.projectType,
      inquiry.budget,
      inquiry.message,
    )
    .run();
}

export async function listInquiries(limit = 100) {
  await requireAdmin();

  const safeLimit = Math.min(Math.max(Math.trunc(limit), 1), 200);
  const response = await getDb()
    .prepare(
      `SELECT
        id, name, company, email, phone, project_type, budget, message, status, created_at
      FROM inquiries
      ORDER BY created_at DESC
      LIMIT ?`,
    )
    .bind(safeLimit)
    .all<Inquiry>();

  return response.results;
}

export async function updateInquiryStatus(id: string, status: InquiryStatus) {
  await requireAdmin();

  return getDb()
    .prepare("UPDATE inquiries SET status = ? WHERE id = ?")
    .bind(status, id)
    .run();
}

export async function getInquiryCounts() {
  await requireAdmin();

  const response = await getDb()
    .prepare(
      `SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) AS new_count,
        SUM(CASE WHEN status = 'contacted' THEN 1 ELSE 0 END) AS contacted_count
      FROM inquiries`,
    )
    .first<{ total: number; new_count: number | null; contacted_count: number | null }>();

  return {
    total: response?.total ?? 0,
    new: response?.new_count ?? 0,
    contacted: response?.contacted_count ?? 0,
  };
}

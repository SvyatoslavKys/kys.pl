"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  createAdminSession,
  deleteAdminSession,
  passwordMatches,
  requireAdmin,
} from "@/lib/auth/session";
import { updateInquiryStatus } from "@/lib/data/inquiries";
import { createProject, updateProject } from "@/lib/data/portfolio";
import { inquiryStatuses, type InquiryStatus } from "@/lib/types";
import { validateProjectForm } from "@/lib/validation";

export type FormActionState = { error: string | null };

export async function loginAction(
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  const password = formData.get("password");

  if (typeof password !== "string" || password.length < 8 || password.length > 200) {
    return { error: "Podaj poprawne hasło." };
  }

  try {
    if (!(await passwordMatches(password))) {
      return { error: "Nieprawidłowe hasło." };
    }

    await createAdminSession();
  } catch (error) {
    console.error("Admin login configuration error", error);
    return { error: "Logowanie nie jest jeszcze skonfigurowane." };
  }

  redirect("/admin");
}

export async function logoutAction() {
  await deleteAdminSession();
  redirect("/admin/login");
}

export async function updateInquiryStatusAction(formData: FormData) {
  await requireAdmin();

  const id = formData.get("id");
  const status = formData.get("status");

  if (
    typeof id !== "string" ||
    id.length < 1 ||
    id.length > 100 ||
    typeof status !== "string" ||
    !inquiryStatuses.includes(status as InquiryStatus)
  ) {
    throw new Error("Invalid inquiry update.");
  }

  await updateInquiryStatus(id, status as InquiryStatus);
  revalidatePath("/admin");
  revalidatePath("/admin/inquiries");
}

export async function createProjectAction(
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const validation = validateProjectForm(formData);

  if (!validation.ok) return { error: validation.message };

  try {
    await createProject(crypto.randomUUID(), validation.data);
  } catch (error) {
    console.error("Failed to create portfolio project", error);
    return { error: "Nie udało się zapisać projektu. Sprawdź, czy slug jest unikalny." };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

export async function updateProjectAction(
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const id = formData.get("id");

  if (typeof id !== "string" || id.length < 1 || id.length > 100) {
    return { error: "Brakuje identyfikatora projektu." };
  }

  const validation = validateProjectForm(formData);
  if (!validation.ok) return { error: validation.message };

  try {
    const result = await updateProject(id, validation.data);
    if (result.meta.changes === 0) return { error: "Projekt nie istnieje." };
  } catch (error) {
    console.error("Failed to update portfolio project", error);
    return { error: "Nie udało się zapisać zmian. Sprawdź, czy slug jest unikalny." };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/portfolio");
  redirect("/admin/portfolio");
}

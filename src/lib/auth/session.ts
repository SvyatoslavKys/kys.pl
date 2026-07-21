import "server-only";

import { cache } from "react";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getCloudflareEnv } from "@/lib/cloudflare";

const COOKIE_NAME = "kys-admin-session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

function sessionKey() {
  const secret = getCloudflareEnv().SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must contain at least 32 characters.");
  }

  return new TextEncoder().encode(secret);
}

async function signSession() {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(sessionKey());
}

async function verifyToken(token: string | undefined) {
  if (!token) return false;

  try {
    const { payload } = await jwtVerify(token, sessionKey(), {
      algorithms: ["HS256"],
    });

    return payload.role === "admin";
  } catch {
    return false;
  }
}

export async function createAdminSession() {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, await signSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_DURATION_SECONDS,
    path: "/",
  });
}

export async function deleteAdminSession() {
  (await cookies()).delete(COOKIE_NAME);
}

export const isAdmin = cache(async () => {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  return verifyToken(token);
});

export const requireAdmin = cache(async () => {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  return { role: "admin" as const };
});

export async function passwordMatches(candidate: string) {
  const expected = getCloudflareEnv().ADMIN_PASSWORD;

  if (!expected) {
    throw new Error("ADMIN_PASSWORD is not configured.");
  }

  const encoder = new TextEncoder();
  const [candidateHash, expectedHash] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(candidate)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);

  const first = new Uint8Array(candidateHash);
  const second = new Uint8Array(expectedHash);
  let difference = first.length ^ second.length;

  for (let index = 0; index < Math.max(first.length, second.length); index += 1) {
    difference |= (first[index] ?? 0) ^ (second[index] ?? 0);
  }

  return difference === 0;
}

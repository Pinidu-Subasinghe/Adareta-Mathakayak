import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/env";
import { getDb } from "@/db";
import { auditLogs } from "@/db/schema";
import { getClientIp } from "@/lib/security";

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  name: string;
  role: "admin";
}

/**
 * Retrieves current Better Auth session on the server (validates against DB/cookie).
 */
export async function getServerSession() {
  if (!isDatabaseConfigured()) {
    return null;
  }
  const reqHeaders = await headers();
  return getAuth().api.getSession({
    headers: reqHeaders,
  });
}

/**
 * Defense-in-depth guard for Admin Server Components / Layouts.
 * Redirects unauthenticated or non-admin users to /admin/login.
 */
export async function requireAdminPage(): Promise<AuthenticatedAdmin> {
  const session = await getServerSession();
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (!session?.user || role !== "admin") {
    redirect("/admin/login");
  }

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: "admin",
  };
}

/**
 * Defense-in-depth guard for Admin Server Actions and API Route Handlers.
 * Throws a strict Authorization error if session is missing or role !== "admin".
 */
export async function requireAdminAction(): Promise<AuthenticatedAdmin> {
  const session = await getServerSession();
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (!session?.user || role !== "admin") {
    throw new Error("UNAUTHORIZED: Admin privileges required.");
  }

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: "admin",
  };
}

/**
 * Records an immutable security audit entry whenever an admin modifies content.
 */
export async function logAdminAction(params: {
  admin: AuthenticatedAdmin;
  action: string;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
}) {
  const reqHeaders = await headers();
  const ipAddress = getClientIp(reqHeaders);

  await getDb().insert(auditLogs).values({
    actorId: params.admin.id,
    actorEmail: params.admin.email,
    action: params.action,
    entityType: params.entityType,
    entityId: params.entityId ?? null,
    ipAddress,
    details: params.details ?? null,
  });
}

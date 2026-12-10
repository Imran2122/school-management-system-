import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { ROLE_HOME, type Role } from "./constants/roles";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireRole(role: Role) {
  const session = await getSession();
  if (!session) redirect("/login");

  const userRole = session.user.role as Role;
  if (userRole !== role) redirect(ROLE_HOME[userRole] ?? "/login");

  return session;
}
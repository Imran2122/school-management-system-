import type { ReactNode } from "react";
import { requireRole } from "@/lib/session";
import type { Role } from "@/lib/constants/roles";

export async function RoleGate({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  await requireRole(role);
  return children;
}

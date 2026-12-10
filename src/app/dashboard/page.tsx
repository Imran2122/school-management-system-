import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { ROLE_HOME, type Role } from "@/lib/constants/roles";

async function DashboardRedirect() {
  const session = await getSession();
  if (!session) return redirect("/login");

  return redirect(ROLE_HOME[(session.user.role as Role)] ?? "/login");
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="p-6 text-sm text-muted-foreground">Loading your dashboard...</p>}>
      <DashboardRedirect />
    </Suspense>
  );
}

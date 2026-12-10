import { Suspense } from "react";
import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { RoleGate } from "@/components/layouts/RoleGate";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout role="admin">
      <Suspense fallback={<p className="p-6 text-sm text-muted-foreground">Loading your dashboard...</p>}>
        <RoleGate role="admin">{children}</RoleGate>
      </Suspense>
    </DashboardLayout>
  );
}
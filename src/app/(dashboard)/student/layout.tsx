import { Suspense } from "react";
import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { RoleGate } from "@/components/layouts/RoleGate";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout role="student">
      <Suspense fallback={<p className="p-6 text-sm text-muted-foreground">Loading your dashboard...</p>}>
        <RoleGate role="student">{children}</RoleGate>
      </Suspense>
    </DashboardLayout>
  );
}
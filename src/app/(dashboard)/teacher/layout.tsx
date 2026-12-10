import { Suspense } from "react";
import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { RoleGate } from "@/components/layouts/RoleGate";

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout role="teacher">
      <Suspense fallback={<p className="p-6 text-sm text-muted-foreground">Loading your dashboard...</p>}>
        <RoleGate role="teacher">{children}</RoleGate>
      </Suspense>
    </DashboardLayout>
  );
}

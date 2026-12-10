import { Suspense } from "react";
import { DashboardLayout } from "@/components/layouts/DashboardLayout";
import { RoleGate } from "@/components/layouts/RoleGate";

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout role="parent">
      <Suspense fallback={<p className="p-6 text-sm text-muted-foreground">Loading your dashboard...</p>}>
        <RoleGate role="parent">{children}</RoleGate>
      </Suspense>
    </DashboardLayout>
  );
}
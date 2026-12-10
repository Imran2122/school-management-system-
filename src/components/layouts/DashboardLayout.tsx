import type { Role } from "@/lib/constants/roles";
import { DashboardNavbar } from "./DashboardNavbar";
import { DashboardSidebar } from "./DashboardSidebar";

type DashboardLayoutProps = {
  children: React.ReactNode;
  role: Role;
};

export function DashboardLayout({ children, role }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <DashboardSidebar role={role} />
      <div className="lg:pl-64">
        <DashboardNavbar role={role} />
        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
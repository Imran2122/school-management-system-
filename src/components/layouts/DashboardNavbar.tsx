import type { Role } from "@/lib/constants/roles";
import { LogoutButton } from "@/components/features/auth/components/LogoutButton";

const roleLabels: Record<Role, string> = {
  admin: "Administrator",
  teacher: "Teacher",
  student: "Student",
  parent: "Parent",
};

export function DashboardNavbar({ role }: { role: Role }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-card/95 px-4 backdrop-blur sm:px-6">
      <p className="text-sm font-medium">{roleLabels[role]} Portal</p>
      <LogoutButton />
    </header>
  );
}
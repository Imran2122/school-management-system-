import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  LayoutDashboard,
  Settings,
  ReceiptText,
  Megaphone,
  School,
  UserRound,
  UsersRound,
} from "lucide-react";
import type { Role } from "@/lib/constants/roles";
import { Logo } from "@/components/shared/Logo";

const roleNavigation: Record<Role, Array<{ label: string; href: string; icon: typeof LayoutDashboard }>> = {
  admin: [
    { label: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Students", href: "/admin/dashboard/students", icon: UsersRound },
    { label: "Teachers", href: "/admin/dashboard/teachers", icon: UserRound },
    { label: "Attendance", href: "/admin/dashboard/attendance", icon: ClipboardCheck },
    { label: "Exams", href: "/admin/dashboard/exams", icon: BookOpen },
    { label: "Fees", href: "/admin/dashboard/fees", icon: CreditCard },
    { label: "Payments", href: "/admin/dashboard/payments", icon: ReceiptText },
    { label: "Parents", href: "/admin/dashboard/parents", icon: UsersRound },
    { label: "Subjects", href: "/admin/dashboard/subjects", icon: School },
    { label: "Sections", href: "/admin/dashboard/sections", icon: School },
    { label: "Routine", href: "/admin/dashboard/routine", icon: CalendarDays },
    { label: "Notices", href: "/admin/dashboard/notices", icon: Megaphone },
    { label: "Reports", href: "/admin/dashboard/reports", icon: BarChart3 },
  ],
  teacher: [
    { label: "Overview", href: "/teacher/dashboard", icon: LayoutDashboard },
    { label: "Routine", href: "/teacher/dashboard/routine", icon: CalendarDays },
    { label: "My Classes", href: "/teacher/dashboard/my-classes", icon: BookOpen },
    { label: "My Students", href: "/teacher/dashboard/my-students", icon: UsersRound },
    { label: "Attendance", href: "/teacher/dashboard/attendance", icon: ClipboardCheck },
    { label: "Results", href: "/teacher/dashboard/results", icon: BarChart3 },
    { label: "Notices", href: "/teacher/dashboard/notices", icon: Megaphone },
  ],
  student: [
    { label: "Overview", href: "/student/dashboard", icon: LayoutDashboard },
    { label: "Routine", href: "/student/dashboard/routine", icon: CalendarDays },
    { label: "Attendance", href: "/student/dashboard/attendance", icon: ClipboardCheck },
    { label: "Results", href: "/student/dashboard/results", icon: BarChart3 },
    { label: "Notices", href: "/student/dashboard/notices", icon: Megaphone },
    { label: "Fees", href: "/student/dashboard/fees", icon: CreditCard },
    { label: "Profile", href: "/student/dashboard/profile", icon: UserRound },
  ],
  parent: [
    { label: "Overview", href: "/parent/dashboard", icon: LayoutDashboard },
    { label: "My Children", href: "/parent/dashboard/children", icon: UsersRound },
    { label: "Attendance", href: "/parent/dashboard/attendance", icon: ClipboardCheck },
    { label: "Results", href: "/parent/dashboard/results", icon: BarChart3 },
    { label: "Notices", href: "/parent/dashboard/notices", icon: Megaphone },
    { label: "Fees", href: "/parent/dashboard/fees", icon: CreditCard },
  ],
};

export function DashboardSidebar({ role }: { role: Role }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-zinc-200/80 bg-card lg:block dark:border-white/10">
      <div className="flex h-16 items-center border-b px-5">
        <Logo />
      </div>
      <nav className="space-y-1 p-3">
        {roleNavigation[role].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-violet-500/10 dark:hover:text-violet-300"
            >
              <span className="grid size-7 place-items-center rounded-lg bg-zinc-100 text-zinc-500 transition group-hover:bg-violet-100 group-hover:text-violet-600 dark:bg-white/5 dark:group-hover:bg-violet-500/15">
                <Icon className="size-4" />
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      {role === "admin" && (
        <Link href="/admin/dashboard/settings" className="absolute bottom-4 left-3 right-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent">
          <Settings className="size-4" />
          Settings
        </Link>
      )}
    </aside>
  );
}
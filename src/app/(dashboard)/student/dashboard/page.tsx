import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  Sparkles,
  UserRound,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StudentDataNotice } from "@/components/features/student/StudentDataNotice";
import { getSession } from "@/lib/session";

const quickLinks = [
  {
    label: "Class routine",
    description: "View today's classes",
    href: "/student/dashboard/routine",
    icon: CalendarDays,
    iconClass: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300",
  },
  {
    label: "Attendance",
    description: "Check your attendance",
    href: "/student/dashboard/attendance",
    icon: ClipboardCheck,
    iconClass: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  {
    label: "Exam results",
    description: "See academic progress",
    href: "/student/dashboard/results",
    icon: BarChart3,
    iconClass: "bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300",
  },
  {
    label: "Fee statement",
    description: "Review payments",
    href: "/student/dashboard/fees",
    icon: CreditCard,
    iconClass: "bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
  },
] as const;

export default function StudentDashboardPage() {
  return (
    <div className="space-y-5 sm:space-y-7">
      <div className="flex items-end justify-between">
        <div>
          <p className="mb-1 text-sm font-medium text-violet-600 dark:text-violet-300">Student portal</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Student Dashboard</h1>
        </div>
        <Link
          href="/student/dashboard/profile"
          className="hidden items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-semibold shadow-sm transition hover:border-violet-200 hover:text-violet-600 sm:flex"
        >
          <UserRound className="size-4" />
          My profile
        </Link>
      </div>

      <Suspense fallback={<div className="h-28 animate-pulse rounded-xl bg-muted" />}>
        <StudentAccount />
      </Suspense>

      <section aria-labelledby="quick-actions">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="quick-actions" className="text-lg font-bold">Quick actions</h2>
          <p className="text-xs font-medium text-muted-foreground">Your academic tools</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-2xl border bg-card p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md"
              >
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${item.iconClass}`}>
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold">{item.label}</span>
                  <span className="mt-0.5 block truncate text-xs text-muted-foreground">{item.description}</span>
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:text-violet-600" />
              </Link>
            );
          })}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.45fr_0.55fr]">
        <Card className="overflow-hidden rounded-2xl border-0 shadow-sm ring-1 ring-zinc-200/70 dark:ring-white/10">
          <CardHeader className="border-b bg-zinc-50/70 pb-4 dark:bg-white/[0.02]">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Academic overview</CardTitle>
              <span className="rounded-full bg-violet-100 px-2.5 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                This session
              </span>
            </div>
          </CardHeader>
          <CardContent className="grid gap-px bg-zinc-100 p-0 dark:bg-white/10 sm:grid-cols-2">
            {[
              { label: "Current class", value: "Not assigned", icon: GraduationCap },
              { label: "Attendance", value: "No records", icon: ClipboardCheck },
              { label: "Latest result", value: "Not published", icon: BarChart3 },
              { label: "Fee balance", value: "No information", icon: CreditCard },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 bg-card p-5">
                  <span className="grid size-9 place-items-center rounded-lg bg-zinc-100 text-zinc-500 dark:bg-white/5">
                    <Icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
                    <p className="mt-1 text-sm font-bold">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 shadow-sm ring-1 ring-zinc-200/70 dark:ring-white/10">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="grid size-8 place-items-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                <Sparkles className="size-4" />
              </span>
              Getting started
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              ["Complete your profile", "Add personal details"],
              ["Open class routine", "Stay prepared for class"],
              ["Check announcements", "Keep up with updates"],
            ].map(([title, description], index) => (
              <div key={title} className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-zinc-100 text-xs font-bold text-zinc-500 dark:bg-white/5">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <StudentDataNotice
        title="Academic records are not connected yet"
        description="Ask your school administrator to add your class, routine, attendance, result, and fee records. They will appear in this portal once available."
      />
    </div>
  );
}

async function StudentAccount() {
  await io();
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 via-violet-600 to-indigo-600 px-5 py-6 text-white shadow-lg shadow-violet-200/50 sm:px-7 sm:py-7 dark:shadow-none">
      <div className="absolute -right-16 -top-20 size-52 rounded-full bg-white/10 blur-sm" />
      <div className="absolute bottom-[-70px] right-28 size-36 rounded-full bg-fuchsia-300/15" />
      <div className="relative flex items-center gap-4">
        <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/15 text-xl font-bold ring-1 ring-white/20 backdrop-blur sm:size-16">
          {session.user.name?.charAt(0).toUpperCase() || "S"}
        </div>
        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-100">Welcome back</p>
            <Sparkles className="size-3.5 text-amber-300" />
          </div>
          <h2 className="truncate text-xl font-bold sm:text-2xl">{session.user.name}</h2>
          <p className="mt-1 truncate text-sm text-violet-100">{session.user.email}</p>
        </div>
      </div>
    </section>
  );
}
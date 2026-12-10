import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UsersRound, GraduationCap, ClipboardCheck, CreditCard } from "lucide-react";
import { db } from "@/lib/db";

const metrics = [
  { label: "Students", role: "student", icon: UsersRound },
  { label: "Teachers", role: "teacher", icon: GraduationCap },
  { label: "Parents", role: "parent", icon: ClipboardCheck },
  { label: "Administrators", role: "admin", icon: CreditCard },
] as const;

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Monitor school activity and administration.</p>
      </div>
      <Suspense fallback={<div className="h-28 animate-pulse rounded-xl bg-muted" />}>
        <AccountMetrics />
      </Suspense>
      <Card>
        <CardHeader><CardTitle>Administration</CardTitle></CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Students", "/admin/dashboard/students"],
            ["Teachers", "/admin/dashboard/teachers"],
            ["Attendance", "/admin/dashboard/attendance"],
            ["Exams", "/admin/dashboard/exams"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg border p-4 text-sm font-medium hover:bg-accent">
              {label}
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

async function AccountMetrics() {
  await io();
  const counts = await Promise.all(
    metrics.map((metric) => db.collection("user").countDocuments({ role: metric.role })),
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label}>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle>
              <Icon className="size-5 text-primary" />
            </CardHeader>
            <CardContent><p className="text-3xl font-bold">{counts[index]}</p></CardContent>
          </Card>
        );
      })}
    </div>
  );
}
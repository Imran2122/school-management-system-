import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import { BarChart3, BookOpen, ClipboardCheck, UsersRound } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default function TeacherDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Your teaching workspace and school account overview.</p>
      </div>
      <Suspense fallback={<div className="h-28 animate-pulse rounded-xl bg-muted" />}>
        <TeacherOverview />
      </Suspense>
      <Card>
        <CardHeader>
          <CardTitle>Teaching tools</CardTitle>
          <CardDescription>Open a workspace to manage teaching activities.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["My Classes", "/teacher/dashboard/my-classes"],
            ["My Students", "/teacher/dashboard/my-students"],
            ["Attendance", "/teacher/dashboard/attendance"],
            ["Results", "/teacher/dashboard/results"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg border p-4 text-sm font-medium transition-colors hover:bg-accent">
              {label}
            </Link>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Class and attendance data</CardTitle>
          <CardDescription>
            Class assignments and attendance records have not been connected to the school database yet.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}

async function TeacherOverview() {
  await io();
  const studentCount = await db.collection("user").countDocuments({ role: "student" });

  const metrics = [
    { label: "Student accounts", value: studentCount, icon: UsersRound },
    { label: "Class assignments", value: "Not configured", icon: BookOpen },
    { label: "Attendance records", value: "Not configured", icon: ClipboardCheck },
    { label: "Published results", value: "Not configured", icon: BarChart3 },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label}>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle>
              <Icon className="size-5 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{metric.value}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

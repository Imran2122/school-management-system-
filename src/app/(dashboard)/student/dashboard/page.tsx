import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StudentDataNotice } from "@/components/features/student/StudentDataNotice";
import { getSession } from "@/lib/session";

export default function StudentDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Your student account and academic portal.</p>
      </div>
      <Suspense fallback={<div className="h-28 animate-pulse rounded-xl bg-muted" />}>
        <StudentAccount />
      </Suspense>
      <StudentDataNotice
        title="Academic records are not connected yet"
        description="Ask your school administrator to add your class, routine, attendance, result, and fee records. They will appear in this portal once available."
      />
      <Card>
        <CardHeader>
          <CardTitle>Student portal</CardTitle>
          <CardDescription>Quick access to your academic sections.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Routine", "/student/dashboard/routine"],
            ["Attendance", "/student/dashboard/attendance"],
            ["Results", "/student/dashboard/results"],
            ["Fees", "/student/dashboard/fees"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg border p-4 text-sm font-medium transition-colors hover:bg-accent">{label}</Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

async function StudentAccount() {
  await io();
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome, {session.user.name}</CardTitle>
        <CardDescription>Signed in as {session.user.email}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Student account</p>
      </CardContent>
    </Card>
  );
}
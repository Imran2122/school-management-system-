import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ParentDataNotice } from "@/components/features/parent/ParentDataNotice";
import { getSession } from "@/lib/session";

export default function ParentDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Parent Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Your family&apos;s school portal.</p>
      </div>
      <Suspense fallback={<div className="h-28 animate-pulse rounded-xl bg-muted" />}>
        <ParentAccount />
      </Suspense>
      <ParentDataNotice
        title="Children are not linked yet"
        description="Ask the school administrator to link student records to your parent account. Attendance, results, and fee information will appear once those records are connected."
      />
      <Card>
        <CardHeader>
          <CardTitle>Family portal</CardTitle>
          <CardDescription>Open a section to view available family records.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Children", "/parent/dashboard/children"],
            ["Attendance", "/parent/dashboard/attendance"],
            ["Results", "/parent/dashboard/results"],
            ["Fees", "/parent/dashboard/fees"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg border p-4 text-sm font-medium transition-colors hover:bg-accent">{label}</Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

async function ParentAccount() {
  await io();
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome, {session.user.name}</CardTitle>
        <CardDescription>Signed in as {session.user.email}</CardDescription>
      </CardHeader>
    </Card>
  );
}
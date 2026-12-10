import { Suspense } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession } from "@/lib/session";

export default function StudentProfilePage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">My Profile</h1><p className="mt-1 text-muted-foreground">Personal and academic information.</p></div>
      <Suspense fallback={<div className="h-28 animate-pulse rounded-xl bg-muted" />}>
        <StudentProfile />
      </Suspense>
    </div>
  );
}

async function StudentProfile() {
  await io();
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <Card>
      <CardHeader>
        <CardTitle>{session.user.name}</CardTitle>
        <CardDescription>Student account</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        <p>Email: {session.user.email}</p>
        <p className="mt-2">Student ID and class details have not been added yet.</p>
      </CardContent>
    </Card>
  );
}
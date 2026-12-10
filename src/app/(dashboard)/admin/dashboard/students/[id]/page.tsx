import { Suspense } from "react";

async function StudentDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Student {id}</h1>
        <p className="mt-1 text-muted-foreground">Student profile and academic summary.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Personal information</h2><p className="mt-3 text-sm text-muted-foreground">Student ID: {id}<br />Status: Active</p></section>
        <section className="rounded-xl border bg-card p-5"><h2 className="font-semibold">Academic information</h2><p className="mt-3 text-sm text-muted-foreground">Class: Grade 8 - A<br />Attendance: 94%</p></section>
      </div>
    </div>
  );
}

export default function StudentDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-6">Loading student...</div>}>
      <StudentDetails params={params} />
    </Suspense>
  );
}
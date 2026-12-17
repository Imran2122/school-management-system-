import { Suspense } from "react";
import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";
import { ExamRoutine } from "@/components/features/exams/ExamRoutine";

export default function RoutinePage() {
  return (
    <div className="space-y-6">
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-muted" />}>
        <ExamRoutine audience="admin" />
      </Suspense>
      <AdminManagementTable
        title="Class Routine"
        description="Review and manage class schedules."
        createLabel="Add schedule"
        columns={[
          { key: "day", label: "Day" },
          { key: "time", label: "Time" },
          { key: "class", label: "Class" },
          { key: "subject", label: "Subject" },
          { key: "room", label: "Room" },
        ]}
        rows={[
          { day: "Sunday", time: "09:00 - 09:45", class: "Grade 8 - A", subject: "Mathematics", room: "Room 201" },
          { day: "Sunday", time: "10:00 - 10:45", class: "Grade 7 - B", subject: "Science", room: "Lab 1" },
        ]}
      />
    </div>
  );
}
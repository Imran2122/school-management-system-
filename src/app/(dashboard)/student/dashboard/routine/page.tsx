import { Suspense } from "react";
import { StudentDataNotice } from "@/components/features/student/StudentDataNotice";
import { ExamRoutine } from "@/components/features/exams/ExamRoutine";

export default function StudentRoutinePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Routine</h1>
        <p className="mt-1 text-muted-foreground">Your upcoming exam schedule and class timetable.</p>
      </div>
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-muted" />}>
      <ExamRoutine audience="student" />
      </Suspense>
      <StudentDataNotice
        title="Weekly class timetable not available"
        description="Your regular weekly class schedule will appear here once the school adds it."
      />
    </div>
  );
}

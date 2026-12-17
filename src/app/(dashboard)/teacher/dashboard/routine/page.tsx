import { Suspense } from "react";
import { ExamRoutine } from "@/components/features/exams/ExamRoutine";

export default function TeacherRoutinePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Exam Routine</h1>
        <p className="mt-1 text-muted-foreground">Upcoming school examinations and their schedules.</p>
      </div>
      <Suspense fallback={<div className="h-72 animate-pulse rounded-2xl bg-muted" />}>
        <ExamRoutine audience="teacher" />
      </Suspense>
    </div>
  );
}

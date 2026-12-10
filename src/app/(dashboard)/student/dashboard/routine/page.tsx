import { StudentDataNotice } from "@/components/features/student/StudentDataNotice";

export default function StudentRoutinePage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">My Routine</h1><p className="mt-1 text-muted-foreground">This week&apos;s class schedule.</p></div>
      <StudentDataNotice title="No routine available" description="Your weekly schedule will appear here once your class and timetable have been added by the school." />
    </div>
  );
}
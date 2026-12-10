import { StudentDataNotice } from "@/components/features/student/StudentDataNotice";

export default function StudentAttendancePage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">My Attendance</h1><p className="mt-1 text-muted-foreground">Your attendance summary for this month.</p></div>
      <StudentDataNotice title="Attendance data unavailable" description="Attendance records will appear here once your school begins recording them." />
    </div>
  );
}
import { ParentDataNotice } from "@/components/features/parent/ParentDataNotice";

export default function ParentAttendancePage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Children Attendance</h1><p className="mt-1 text-muted-foreground">Monthly attendance for your children.</p></div>
      <ParentDataNotice
        title="Attendance data unavailable"
        description="Attendance records will appear here after student records are linked to your parent account and attendance tracking is configured."
      />
    </div>
  );
}
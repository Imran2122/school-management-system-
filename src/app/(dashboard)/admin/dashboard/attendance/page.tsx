import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function AttendancePage() {
  return (
    <AdminManagementTable
      title="Attendance"
      description="Review daily class attendance records."
      columns={[
        { key: "date", label: "Date" },
        { key: "class", label: "Class" },
        { key: "present", label: "Present" },
        { key: "absent", label: "Absent" },
        { key: "rate", label: "Attendance rate" },
      ]}
      rows={[
        { date: "2026-12-10", class: "Grade 8 - A", present: "38", absent: "2", rate: "95%" },
        { date: "2026-12-10", class: "Grade 7 - B", present: "34", absent: "3", rate: "92%" },
      ]}
    />
  );
}
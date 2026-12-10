import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function ExamsPage() {
  return (
    <AdminManagementTable
      title="Exams"
      description="Schedule and monitor examinations."
      createLabel="Schedule exam"
      columns={[
        { key: "exam", label: "Exam" },
        { key: "subject", label: "Subject" },
        { key: "class", label: "Class" },
        { key: "date", label: "Date" },
        { key: "status", label: "Status" },
      ]}
      rows={[
        { exam: "Mid-Term 2026", subject: "Mathematics", class: "Grade 8", date: "2026-12-18", status: "Scheduled" },
        { exam: "Mid-Term 2026", subject: "Science", class: "Grade 7", date: "2026-12-20", status: "Scheduled" },
      ]}
    />
  );
}
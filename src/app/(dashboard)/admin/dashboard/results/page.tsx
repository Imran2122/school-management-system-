import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function ResultsPage() {
  return (
    <AdminManagementTable
      title="Results"
      description="Review published student results."
      columns={[
        { key: "student", label: "Student" },
        { key: "class", label: "Class" },
        { key: "exam", label: "Exam" },
        { key: "score", label: "Score" },
        { key: "grade", label: "Grade" },
      ]}
      rows={[
        { student: "Ariana Khan", class: "Grade 8 - A", exam: "Mid-Term", score: "92%", grade: "A+" },
        { student: "Noah Rahman", class: "Grade 7 - B", exam: "Mid-Term", score: "84%", grade: "A" },
      ]}
    />
  );
}
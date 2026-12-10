import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function SectionsPage() {
  return (
    <AdminManagementTable
      title="Sections"
      description="Manage class sections and capacity."
      createLabel="Add section"
      columns={[
        { key: "section", label: "Section" },
        { key: "class", label: "Class" },
        { key: "teacher", label: "Class teacher" },
        { key: "students", label: "Students" },
      ]}
      rows={[
        { section: "A", class: "Grade 8", teacher: "Farzana Akter", students: "40" },
        { section: "B", class: "Grade 7", teacher: "Daniel Hasan", students: "37" },
      ]}
    />
  );
}
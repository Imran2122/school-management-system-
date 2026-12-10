import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function SubjectsPage() {
  return (
    <AdminManagementTable
      title="Subjects"
      description="Manage subjects offered by the school."
      createLabel="Add subject"
      columns={[
        { key: "code", label: "Code" },
        { key: "name", label: "Subject" },
        { key: "teacher", label: "Lead teacher" },
        { key: "classes", label: "Classes" },
      ]}
      rows={[
        { code: "MATH", name: "Mathematics", teacher: "Farzana Akter", classes: "6" },
        { code: "SCI", name: "Science", teacher: "Daniel Hasan", classes: "5" },
        { code: "ENG", name: "English", teacher: "Nadia Chowdhury", classes: "8" },
      ]}
    />
  );
}
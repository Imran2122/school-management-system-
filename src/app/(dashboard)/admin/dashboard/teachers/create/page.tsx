import { AdminRecordForm } from "@/components/features/admin/AdminRecordForm";

export default function CreateTeacherPage() {
  return (
    <AdminRecordForm
      title="Add Teacher"
      description="Create a new teacher record."
      cancelHref="/admin/dashboard/teachers"
      fields={[
        { name: "name", label: "Full name", placeholder: "Teacher name" },
        { name: "teacherId", label: "Teacher ID", placeholder: "TCH-104" },
        { name: "email", label: "Email", type: "email", placeholder: "teacher@school.edu" },
        { name: "subject", label: "Primary subject", placeholder: "Mathematics" },
        { name: "phone", label: "Phone", placeholder: "+880..." },
        { name: "qualification", label: "Qualification", placeholder: "M.Sc." },
      ]}
    />
  );
}
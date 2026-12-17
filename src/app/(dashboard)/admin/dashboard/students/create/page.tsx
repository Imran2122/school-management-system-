import { AdminRecordForm } from "@/components/features/admin/AdminRecordForm";

export default function CreateStudentPage() {
  return (
    <AdminRecordForm
      title="Add Student"
      description="Create a new student record."
      cancelHref="/admin/dashboard/students"
      submitEndpoint="/api/admin/students"
      fields={[
        { name: "name", label: "Full name", placeholder: "Student name" },
        { name: "studentId", label: "Student ID", placeholder: "STU-1004" },
        { name: "email", label: "Email", type: "email", placeholder: "student@school.edu" },
        { name: "password", label: "Password", type: "password", placeholder: "Minimum 6 characters" },
        { name: "class", label: "Class", placeholder: "Grade 8 - A" },
        { name: "guardian", label: "Guardian", placeholder: "Guardian name" },
        { name: "phone", label: "Guardian phone", placeholder: "+880..." },
      ]}
    />
  );
}
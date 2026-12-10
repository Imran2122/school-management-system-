import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function TeachersPage() {
  return (
    <AdminManagementTable
      title="Teachers"
      description="Manage teaching staff and assignments."
      createHref="/admin/dashboard/teachers/create"
      createLabel="Add teacher"
      columns={[
        { key: "id", label: "Teacher ID" },
        { key: "name", label: "Name" },
        { key: "subject", label: "Subject" },
        { key: "email", label: "Email" },
        { key: "status", label: "Status" },
      ]}
      rows={[
        { id: "TCH-101", name: "Farzana Akter", subject: "Mathematics", email: "farzana@school.edu", status: "Active" },
        { id: "TCH-102", name: "Daniel Hasan", subject: "Science", email: "daniel@school.edu", status: "Active" },
        { id: "TCH-103", name: "Nadia Chowdhury", subject: "English", email: "nadia@school.edu", status: "Leave" },
      ]}
    />
  );
}
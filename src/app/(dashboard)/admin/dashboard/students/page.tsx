import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";

export default function StudentsPage() {
  return (
    <AdminManagementTable
      title="Students"
      description="View and manage enrolled students."
      createHref="/admin/dashboard/students/create"
      createLabel="Add student"
      detailHrefPrefix="/admin/dashboard/students"
      columns={[
        { key: "id", label: "Student ID" },
        { key: "name", label: "Name" },
        { key: "class", label: "Class" },
        { key: "guardian", label: "Guardian" },
        { key: "status", label: "Status" },
      ]}
      rows={[
        { id: "STU-1001", name: "Ariana Khan", class: "Grade 8 - A", guardian: "Rafi Khan", status: "Active" },
        { id: "STU-1002", name: "Noah Rahman", class: "Grade 7 - B", guardian: "Sadia Rahman", status: "Active" },
        { id: "STU-1003", name: "Maya Islam", class: "Grade 9 - A", guardian: "Imran Islam", status: "Active" },
      ]}
    />
  );
}
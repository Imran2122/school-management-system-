import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";
import { db } from "@/lib/db";
import { io } from "next/cache";

export default async function StudentsPage() {
  await io();
  const users = await db.collection("user").find({ role: "student" }).toArray();
  const rows = users.map((user) => ({
    id: String(user.studentId ?? user._id),
    deleteId: String(user._id),
    studentId: String(user.studentId ?? ""),
    name: String(user.name ?? ""),
    email: String(user.email ?? ""),
    class: String(user.class ?? ""),
    guardian: String(user.guardian ?? ""),
    phone: String(user.phone ?? ""),
    status: "Active",
  }));

  return (
    <AdminManagementTable
      title="Students"
      description="View and manage enrolled students."
      createHref="/admin/dashboard/students/create"
      createLabel="Add student"
      detailHrefPrefix="/admin/dashboard/students"
      deleteEndpoint="/api/admin/students"
      updateEndpoint="/api/admin/students"
      updateFields={[
        { key: "name", label: "Full name", required: true },
        { key: "studentId", label: "Student ID" },
        { key: "email", label: "Email", type: "email", required: true },
        { key: "class", label: "Class" },
        { key: "guardian", label: "Guardian" },
        { key: "phone", label: "Guardian phone", type: "tel" },
      ]}
      deleteEntityLabel="student"
      deleteHelpText="Their login account will also be removed. This action cannot be undone."
      columns={[
        { key: "id", label: "Student ID" },
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "class", label: "Class" },
        { key: "guardian", label: "Guardian" },
        { key: "status", label: "Status" },
      ]}
      rows={rows}
    />
  );
}
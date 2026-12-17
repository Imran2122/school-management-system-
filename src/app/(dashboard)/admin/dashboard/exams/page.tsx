import { AdminManagementTable } from "@/components/features/admin/AdminManagementTable";
import { db } from "@/lib/db";
import { io } from "next/cache";

export default async function ExamsPage() {
  await io();
  const exams = await db.collection("exam").find({}).sort({ date: 1 }).toArray();
  const rows = exams.map((exam) => ({
    deleteId: String(exam._id),
    exam: String(exam.name ?? ""),
    subject: String(exam.subject ?? ""),
    class: String(exam.class ?? ""),
    date: String(exam.date ?? ""),
    time: exam.startTime && exam.endTime
      ? `${String(exam.startTime)} - ${String(exam.endTime)}`
      : "Time not set",
    status: String(exam.status ?? "Scheduled"),
  }));

  return (
    <AdminManagementTable
      title="Exams"
      description="Schedule and monitor examinations."
      createHref="/admin/dashboard/exams/create"
      createLabel="Schedule exam"
      editHrefPrefix="/admin/dashboard/exams"
      deleteEndpoint="/api/admin/exams"
      deleteEntityLabel="exam"
      columns={[
        { key: "exam", label: "Exam" },
        { key: "subject", label: "Subject" },
        { key: "class", label: "Class" },
        { key: "date", label: "Date" },
        { key: "time", label: "Time" },
        { key: "status", label: "Status" },
      ]}
      rows={rows}
    />
  );
}
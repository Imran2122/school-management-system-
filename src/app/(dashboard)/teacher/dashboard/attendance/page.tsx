import { AttendanceManager } from "@/components/features/attendance/AttendanceManager";
import { db } from "@/lib/db";
import { getDhakaDateOnly } from "@/lib/date-only";
import { io } from "next/cache";

export default async function TeacherAttendancePage() {
  await io();
  const students = await db.collection("user")
    .find({ role: "student" })
    .project({ _id: 1, name: 1, studentId: 1, email: 1, phone: 1, class: 1 })
    .sort({ class: 1, name: 1 })
    .toArray();
  const initialStudents = students.map((student) => ({
    id: String(student._id),
    name: String(student.name ?? ""),
    studentCode: String(student.studentId ?? ""),
    email: String(student.email ?? ""),
    phone: String(student.phone ?? ""),
    class: String(student.class ?? "").trim() || "Unassigned",
  }));
  const initialDate = getDhakaDateOnly(new Date());

  return <AttendanceManager initialStudents={initialStudents} initialDate={initialDate} />;
}

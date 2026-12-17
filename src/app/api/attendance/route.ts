import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  calculateAttendanceFine,
  ALL_STUDENTS_ATTENDANCE_CLASS,
  parseAttendanceSubmission,
} from "@/lib/attendance";
import { isValidDateOnly } from "@/lib/date-only";

async function authorizeAttendanceUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return { response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  if (session.user.role !== "admin" && session.user.role !== "teacher") {
    return { response: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }

  return { userId: session.user.id };
}

async function getLateCountsBeforeDate(date: string, studentIds: string[]) {
  if (!studentIds.length) return new Map<string, number>();

  const requestedStudents = new Set(studentIds);
  const pastSheets = await db.collection("attendance")
    .find({
      date: { $lt: date },
      "records.studentId": { $in: studentIds },
    })
    .project({ date: 1, records: 1 })
    .toArray();
  const lateDatesByStudent = new Map<string, Set<string>>();
  for (const sheet of pastSheets) {
    const sheetDate = String(sheet.date ?? "");
    if (!Array.isArray(sheet.records)) continue;
    for (const record of sheet.records) {
      if (record?.status !== "Late") continue;
      const studentId = String(record.studentId ?? "");
      if (!requestedStudents.has(studentId)) continue;
      const dates = lateDatesByStudent.get(studentId) ?? new Set<string>();
      dates.add(sheetDate);
      lateDatesByStudent.set(studentId, dates);
    }
  }

  return new Map(
    studentIds.map((studentId) => [studentId, lateDatesByStudent.get(studentId)?.size ?? 0]),
  );
}

export async function GET(request: Request) {
  const authorization = await authorizeAttendanceUser();
  if ("response" in authorization) return authorization.response;

  const url = new URL(request.url);
  const date = url.searchParams.get("date")?.trim() ?? "";
  if (!isValidDateOnly(date)) {
    return NextResponse.json({ error: "Select a valid attendance date" }, { status: 400 });
  }

  const students = await db.collection("user")
    .find({ role: "student" })
    .project({ _id: 1, name: 1, studentId: 1, email: 1, phone: 1, class: 1 })
    .sort({ name: 1 })
    .toArray();
  const studentIds = students.map((student) => String(student._id));
  const [attendance, lateCountsBefore] = await Promise.all([
    db.collection("attendance").findOne({ date, class: ALL_STUDENTS_ATTENDANCE_CLASS }),
    getLateCountsBeforeDate(date, studentIds),
  ]);

  return NextResponse.json({
    students: students.map((student) => ({
      id: String(student._id),
      name: String(student.name ?? ""),
      studentCode: String(student.studentId ?? ""),
      email: String(student.email ?? ""),
      phone: String(student.phone ?? ""),
      class: String(student.class ?? "").trim() || "Unassigned",
      lateCountBefore: lateCountsBefore.get(String(student._id)) ?? 0,
    })),
    records: Array.isArray(attendance?.records)
      ? attendance.records.map((record) => ({
          studentId: String(record.studentId ?? ""),
          status: record.status,
          fine: calculateAttendanceFine(
            record.status,
            lateCountsBefore.get(String(record.studentId ?? "")) ?? 0,
          ),
        }))
      : [],
    saved: Boolean(attendance),
  });
}

export async function PUT(request: Request) {
  const authorization = await authorizeAttendanceUser();
  if ("response" in authorization) return authorization.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit valid JSON attendance data" }, { status: 400 });
  }

  const { data, error } = parseAttendanceSubmission(body);
  if (!data) {
    return NextResponse.json({ error }, { status: 400 });
  }
  if (data.class !== ALL_STUDENTS_ATTENDANCE_CLASS) {
    return NextResponse.json({ error: "Submit attendance for the full student roster" }, { status: 400 });
  }

  const rosterStudents = await db.collection("user")
    .find({ role: "student" })
    .project({ _id: 1, name: 1, studentId: 1, email: 1, phone: 1, class: 1 })
    .toArray();
  const classStudentIds = new Set(rosterStudents.map((student) => String(student._id)));
  if (
    classStudentIds.size !== data.records.length ||
    data.records.some((record) => !classStudentIds.has(record.studentId))
  ) {
    return NextResponse.json(
      { error: "Student roster changed. Reload attendance and try again." },
      { status: 409 },
    );
  }

  const lateCountsBefore = await getLateCountsBeforeDate(
    data.date,
    data.records.map((record) => record.studentId),
  );
  const studentById = new Map(rosterStudents.map((student) => [String(student._id), student]));
  const records = data.records.map((record) => {
    const student = studentById.get(record.studentId);
    return {
      studentId: record.studentId,
      name: String(student?.name ?? ""),
      studentCode: String(student?.studentId ?? ""),
      email: String(student?.email ?? ""),
      phone: String(student?.phone ?? ""),
      class: String(student?.class ?? "").trim() || "Unassigned",
      status: record.status,
      fine: calculateAttendanceFine(
        record.status,
        lateCountsBefore.get(record.studentId) ?? 0,
      ),
    };
  });

  const now = new Date();
  await db.collection("attendance").updateOne(
    { date: data.date, class: data.class },
    {
      $set: {
        records,
        markedBy: authorization.userId,
        updatedAt: now,
      },
      $setOnInsert: { createdAt: now },
    },
    { upsert: true },
  );

  return NextResponse.json({ success: true });
}

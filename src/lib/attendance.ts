import { isValidDateOnly } from "./date-only";

export const ATTENDANCE_STATUSES = ["Present", "Absent", "Late"] as const;
export const ABSENT_FINE_AMOUNT = 50;
export const LATE_FINE_AMOUNT = 100;
export const LATE_FINE_INTERVAL = 3;
export const ALL_STUDENTS_ATTENDANCE_CLASS = "All students";
export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];

export function calculateAttendanceFine(
  status: AttendanceStatus | undefined,
  previousLateCount = 0,
) {
  if (status === "Absent") return ABSENT_FINE_AMOUNT;
  if (status === "Late" && (previousLateCount + 1) % LATE_FINE_INTERVAL === 0) {
    return LATE_FINE_AMOUNT;
  }
  return 0;
}

export type AttendanceSubmission = {
  date: string;
  class: string;
  records: Array<{ studentId: string; status: AttendanceStatus }>;
};

export function parseAttendanceSubmission(
  value: unknown,
): { data?: AttendanceSubmission; error?: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { error: "Please provide valid attendance details" };
  }

  const body = value as Record<string, unknown>;
  const date = String(body.date ?? "").trim();
  const studentClass = String(body.class ?? "").trim();
  if (!isValidDateOnly(date)) return { error: "Please select a valid attendance date" };
  if (!studentClass) return { error: "Please select the student roster" };
  if (!Array.isArray(body.records) || body.records.length === 0) {
    return { error: "No students found for attendance" };
  }

  const records: AttendanceSubmission["records"] = [];
  const seenStudentIds = new Set<string>();
  for (const entry of body.records) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      return { error: "Invalid student attendance record" };
    }

    const record = entry as Record<string, unknown>;
    const studentId = String(record.studentId ?? "").trim();
    const status = ATTENDANCE_STATUSES.find(
      (allowedStatus) => allowedStatus === record.status,
    );
    if (!/^[\da-f]{24}$/i.test(studentId) || !status || seenStudentIds.has(studentId)) {
      return { error: "Invalid or duplicate student attendance record" };
    }

    seenStudentIds.add(studentId);
    records.push({ studentId, status });
  }

  return { data: { date, class: studentClass, records } };
}

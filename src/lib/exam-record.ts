import { isValidDateOnly } from "./date-only";

export const EXAM_STATUSES = ["Scheduled", "In Progress", "Completed", "Cancelled"] as const;

export type ExamRecordInput = {
  name: string;
  subject: string;
  class: string;
  date: string;
  startTime: string;
  endTime: string;
  status: (typeof EXAM_STATUSES)[number];
};

export function parseExamRecord(value: unknown): { data?: ExamRecordInput; error?: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { error: "Please provide valid exam details" };
  }

  const body = value as Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const studentClass = String(body.class ?? "").trim();
  const date = String(body.date ?? "").trim();
  const startTime = String(body.startTime ?? "").trim();
  const endTime = String(body.endTime ?? "").trim();
  const status = String(body.status ?? "").trim();

  if (!name || !subject || !studentClass || !date || !startTime || !endTime || !status) {
    return { error: "Please complete all fields" };
  }
  if (!isValidDateOnly(date)) {
    return { error: "Please enter a valid exam date" };
  }
  const validTime = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (!validTime.test(startTime) || !validTime.test(endTime)) {
    return { error: "Please enter valid exam start and end times" };
  }
  if (startTime >= endTime) {
    return { error: "Exam end time must be after its start time" };
  }
  const validStatus = EXAM_STATUSES.find((allowedStatus) => allowedStatus === status);
  if (!validStatus) {
    return { error: "Please select a valid exam status" };
  }

  return {
    data: {
      name,
      subject,
      class: studentClass,
      date,
      startTime,
      endTime,
      status: validStatus,
    },
  };
}

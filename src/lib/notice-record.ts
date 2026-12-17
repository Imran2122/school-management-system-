import { isValidDateOnly } from "@/lib/date-only";

export const NOTICE_AUDIENCES = ["Everyone", "Students", "Teachers", "Parents"] as const;
export const NOTICE_STATUSES = ["Draft", "Published"] as const;

export type NoticeRecordInput = {
  title: string;
  date: string;
  audience: (typeof NOTICE_AUDIENCES)[number];
  content: string;
  status: (typeof NOTICE_STATUSES)[number];
};

export function parseNoticeRecord(
  value: unknown,
): { data?: NoticeRecordInput; error?: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { error: "Please provide valid notice details" };
  }

  const body = value as Record<string, unknown>;
  const title = String(body.title ?? "").trim();
  const date = String(body.date ?? "").trim();
  const audience = NOTICE_AUDIENCES.find((option) => option === body.audience);
  const content = String(body.content ?? "").trim();
  const status = NOTICE_STATUSES.find((option) => option === body.status);

  if (!title || !date || !audience || !content || !status) {
    return { error: "Please complete all fields" };
  }
  if (!isValidDateOnly(date)) {
    return { error: "Please provide a valid notice date" };
  }
  if (title.length > 150) {
    return { error: "Notice title must be 150 characters or fewer" };
  }
  if (content.length > 10000) {
    return { error: "Notice content must be 10,000 characters or fewer" };
  }

  return { data: { title, date, audience, content, status } };
}

import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { parseNoticeRecord } from "@/lib/notice-record";

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit valid notice data" }, { status: 400 });
  }

  const { data, error } = parseNoticeRecord(body);
  if (!data) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const now = new Date();
  const result = await db.collection("notices").insertOne({
    ...data,
    publishedAt: data.status === "Published" ? now : null,
    createdBy: session.user.id,
    createdAt: now,
    updatedAt: now,
  });

  return NextResponse.json({ success: true, id: result.insertedId.toString() });
}

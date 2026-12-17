import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { parseNoticeRecord } from "@/lib/notice-record";

type RouteContext = { params: Promise<{ id: string }> };

async function authorizeAdmin() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return { response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  if (session.user.role !== "admin") {
    return { response: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  return { response: null };
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const { response } = await authorizeAdmin();
  if (response) return response;

  const { id } = await params;
  if (!/^[\da-f]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid notice ID" }, { status: 400 });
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

  const noticeId = new ObjectId(id);
  const existing = await db.collection("notices").findOne({ _id: noticeId });
  if (!existing) {
    return NextResponse.json({ error: "Notice not found" }, { status: 404 });
  }

  const now = new Date();
  const publishedAt =
    data.status === "Published" ? existing.publishedAt ?? now : null;
  await db.collection("notices").updateOne(
    { _id: noticeId },
    { $set: { ...data, publishedAt, updatedAt: now } },
  );

  return NextResponse.json({ success: true });
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { response } = await authorizeAdmin();
  if (response) return response;

  const { id } = await params;
  if (!/^[\da-f]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid notice ID" }, { status: 400 });
  }

  const result = await db.collection("notices").deleteOne({ _id: new ObjectId(id) });
  if (!result.deletedCount) {
    return NextResponse.json({ error: "Notice not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}

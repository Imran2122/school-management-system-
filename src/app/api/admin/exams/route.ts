import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { parseExamRecord } from "@/lib/exam-record";

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { data, error } = parseExamRecord(await request.json());
  if (!data) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const now = new Date();
  const result = await db.collection("exam").insertOne({
    ...data,
    createdAt: now,
    updatedAt: now,
  });

  return NextResponse.json({ success: true, id: result.insertedId.toString() });
}

import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { parseExamRecord } from "@/lib/exam-record";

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
    return NextResponse.json({ error: "Invalid exam ID" }, { status: 400 });
  }

  const { data, error } = parseExamRecord(await request.json());
  if (!data) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const result = await db.collection("exam").updateOne(
    { _id: new ObjectId(id) },
    { $set: { ...data, updatedAt: new Date() } },
  );
  if (!result.matchedCount) {
    return NextResponse.json({ error: "Exam not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { response } = await authorizeAdmin();
  if (response) return response;

  const { id } = await params;
  if (!/^[\da-f]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid exam ID" }, { status: 400 });
  }

  const result = await db.collection("exam").deleteOne({ _id: new ObjectId(id) });
  if (!result.deletedCount) {
    return NextResponse.json({ error: "Exam not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  if (!/^[\da-f]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid student ID" }, { status: 400 });
  }

  const userId = new ObjectId(id);
  const student = await db.collection("user").findOne({ _id: userId, role: "student" });
  if (!student) {
    return NextResponse.json({ error: "Student not found" }, { status: 404 });
  }

  const body: unknown = await request.json();
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid student details" }, { status: 400 });
  }

  const values = body as Record<string, unknown>;
  const name = String(values.name ?? "").trim();
  const email = String(values.email ?? "").trim().toLowerCase();
  const studentId = String(values.studentId ?? "").trim();
  const studentClass = String(values.class ?? "").trim();
  const guardian = String(values.guardian ?? "").trim();
  const phone = String(values.phone ?? "").trim();

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid name and email address" }, { status: 400 });
  }

  const escapedEmail = email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const existingEmail = await db.collection("user").findOne({
    _id: { $ne: userId },
    email: { $regex: `^${escapedEmail}$`, $options: "i" },
  });
  if (existingEmail) {
    return NextResponse.json({ error: "A user with this email already exists" }, { status: 409 });
  }

  if (studentId) {
    const existingStudentId = await db.collection("user").findOne({
      _id: { $ne: userId },
      role: "student",
      studentId,
    });
    if (existingStudentId) {
      return NextResponse.json({ error: "This student ID is already in use" }, { status: 409 });
    }
  }

  const setFields: Record<string, string | Date> = {
    name,
    email,
    class: studentClass,
    guardian,
    phone,
    updatedAt: new Date(),
  };
  if (studentId) setFields.studentId = studentId;
  const update: {
    $set: Record<string, string | Date>;
    $unset?: { studentId: "" };
  } = { $set: setFields };
  if (!studentId && student.studentId) update.$unset = { studentId: "" };
  await db.collection("user").updateOne({ _id: userId, role: "student" }, update);

  return NextResponse.json({ success: true });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  if (!/^[\da-f]{24}$/i.test(id)) {
    return NextResponse.json({ error: "Invalid student ID" }, { status: 400 });
  }

  const userId = new ObjectId(id);
  const student = await db.collection("user").findOne({ _id: userId, role: "student" });
  if (!student) {
    return NextResponse.json({ error: "Student not found" }, { status: 404 });
  }

  await Promise.all([
    db.collection("account").deleteMany({ userId }),
    db.collection("session").deleteMany({ userId }),
  ]);
  await db.collection("user").deleteOne({ _id: userId, role: "student" });

  return NextResponse.json({ success: true });
}

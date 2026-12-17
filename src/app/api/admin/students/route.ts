import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { hashPassword } from "@better-auth/utils/password";

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "").trim();
  const studentId = String(body.studentId ?? "").trim();
  const studentClass = String(body.class ?? "").trim();
  const guardian = String(body.guardian ?? "").trim();
  const phone = String(body.phone ?? "").trim();

  if (!name || !email || !password || !studentId || !studentClass || !guardian || !phone) {
    return NextResponse.json({ error: "Please complete all fields" }, { status: 400 });
  }
  if (password.length < 6) {
    return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
  }
  if (!email.includes("@")) {
    return NextResponse.json({ error: "Please enter a valid email" }, { status: 400 });
  }

  const existingUser = await db.collection("user").findOne({
    email: { $regex: `^${email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" },
  });
  if (existingUser) {
    return NextResponse.json({ error: "A user with this email already exists" }, { status: 409 });
  }

  const now = new Date();
  const userId = new ObjectId();
  await db.collection("user").insertOne({
    _id: userId,
    name,
    email,
    emailVerified: false,
    image: null,
    role: "student",
    studentId,
    class: studentClass,
    guardian,
    phone,
    createdAt: now,
    updatedAt: now,
  });

  await db.collection("account").insertOne({
    _id: new ObjectId(),
    accountId: userId.toString(),
    providerId: "credential",
    userId,
    password: await hashPassword(password),
    createdAt: now,
    updatedAt: now,
  });

  return NextResponse.json({
    success: true,
    student: {
      id: studentId,
      name,
      email,
      class: studentClass,
      guardian,
      status: "Active",
    },
  });
}

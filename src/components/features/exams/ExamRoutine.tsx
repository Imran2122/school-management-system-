import { ObjectId } from "mongodb";
import { io } from "next/cache";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StudentDataNotice } from "@/components/features/student/StudentDataNotice";
import { db } from "@/lib/db";
import { getDhakaDateOnly, isValidDateOnly } from "@/lib/date-only";
import { requireRole } from "@/lib/session";

type Audience = "admin" | "teacher" | "student";

export async function ExamRoutine({ audience }: { audience: Audience }) {
  await io();
  const session = await requireRole(audience);
  let studentClass = "";

  if (audience === "student") {
    const student = /^[\da-f]{24}$/i.test(session.user.id)
      ? await db.collection("user").findOne(
          { _id: new ObjectId(session.user.id) },
          { projection: { class: 1 } },
        )
      : null;
    studentClass = String(student?.class ?? "").trim();

    if (!studentClass) {
      return (
        <StudentDataNotice
          title="Your class is not assigned yet"
          description="Ask the school administrator to assign your class before viewing its exam schedule."
        />
      );
    }
  }

  const today = getDhakaDateOnly(new Date());
  const exams = await db.collection("exam")
    .find({
      ...(audience === "student" ? { class: studentClass } : {}),
      date: { $gte: today },
      status: { $in: ["Scheduled", "In Progress"] },
    })
    .sort({ date: 1, startTime: 1 })
    .toArray();

  return (
    <Card className="gap-0 overflow-hidden rounded-2xl shadow-sm">
      <CardHeader className="border-b bg-muted/20">
        <CardTitle className="text-base">
          {audience === "student" ? `Upcoming exam routine · ${studentClass}` : "Upcoming school exam routine"}
        </CardTitle>
      </CardHeader>
      {exams.length ? (
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b bg-muted/10 text-left text-muted-foreground">
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Time</th>
                <th className="px-5 py-3 font-medium">Exam</th>
                <th className="px-5 py-3 font-medium">Subject</th>
                {audience !== "student" && <th className="px-5 py-3 font-medium">Class</th>}
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {exams.map((exam) => {
                const examDate = String(exam.date ?? "");
                const displayDate = isValidDateOnly(examDate)
                  ? new Date(`${examDate}T00:00:00+06:00`).toLocaleDateString("en-BD", {
                      weekday: "short",
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      timeZone: "Asia/Dhaka",
                    })
                  : examDate;
                const status = String(exam.status ?? "Scheduled");
                const statusStyle = status === "In Progress"
                  ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                  : "bg-sky-500/10 text-sky-700 dark:text-sky-400";
                const time = exam.startTime && exam.endTime
                  ? `${String(exam.startTime)} - ${String(exam.endTime)}`
                  : "Time not set";

                return (
                  <tr key={String(exam._id)} className="border-b last:border-0">
                    <td className="whitespace-nowrap px-5 py-4 font-medium">{displayDate}</td>
                    <td className="whitespace-nowrap px-5 py-4">{time}</td>
                    <td className="px-5 py-4">{String(exam.name ?? "")}</td>
                    <td className="px-5 py-4">{String(exam.subject ?? "")}</td>
                    {audience !== "student" && (
                      <td className="px-5 py-4">{String(exam.class ?? "")}</td>
                    )}
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle}`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      ) : (
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          No upcoming exams are scheduled{audience === "student" ? " for your class" : ""}.
        </CardContent>
      )}
    </Card>
  );
}

import { Banknote, CalendarDays, CheckCircle2, Clock3, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ALL_STUDENTS_ATTENDANCE_CLASS,
  ATTENDANCE_STATUSES,
  calculateAttendanceFine,
} from "@/lib/attendance";
import { db } from "@/lib/db";
import { io } from "next/cache";
import { requireRole } from "@/lib/session";

export default async function StudentAttendancePage() {
  await io();
  const session = await requireRole("student");
  const attendanceDays = await db.collection("attendance")
    .find({ "records.studentId": session.user.id })
    .sort({ date: 1 })
    .toArray();

  const recordsByDate = new Map<string, { date: string; class: string; status: string }>();
  for (const day of attendanceDays) {
    const dayRecords = Array.isArray(day.records) ? day.records : [];
    const record = dayRecords.find((entry) => entry?.studentId === session.user.id);
    if (!record) continue;

    const date = String(day.date ?? "");
    const existing = recordsByDate.get(date);
    if (!existing || day.class === ALL_STUDENTS_ATTENDANCE_CLASS) {
      recordsByDate.set(date, {
        date,
        class: String(record.class ?? day.class ?? ""),
        status: String(record.status ?? ""),
      });
    }
  }

  let previousLateCount = 0;
  const records = [...recordsByDate.values()]
    .sort((first, second) => first.date.localeCompare(second.date))
    .map((record) => {
      const status = ATTENDANCE_STATUSES.find((value) => value === record.status);
      const fine = calculateAttendanceFine(status, previousLateCount);
      if (status === "Late") previousLateCount++;
      return { ...record, fine };
    })
    .reverse();

  const present = records.filter((record) => record.status === "Present").length;
  const absent = records.filter((record) => record.status === "Absent").length;
  const late = records.filter((record) => record.status === "Late").length;
  const totalFine = records.reduce((total, record) => total + record.fine, 0);
  const attendanceRate = records.length ? Math.round((present / records.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Attendance</h1>
        <p className="mt-1 text-muted-foreground">Your latest attendance records and summary.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <SummaryCard label="Attendance rate" value={`${attendanceRate}%`} icon={<CalendarDays className="size-5" />} />
        <SummaryCard label="Present" value={present} icon={<CheckCircle2 className="size-5" />} />
        <SummaryCard label="Absent" value={absent} icon={<XCircle className="size-5" />} />
        <SummaryCard label="Late" value={late} icon={<Clock3 className="size-5" />} />
        <SummaryCard label="Total fines" value={`৳${totalFine}`} icon={<Banknote className="size-5" />} />
      </div>

      <Card className="gap-0 overflow-hidden rounded-2xl shadow-sm">
        <CardHeader className="border-b bg-muted/20">
          <CardTitle className="text-base">Recent attendance</CardTitle>
        </CardHeader>
        {records.length ? (
          <CardContent className="p-0">
            <div className="divide-y">
              {records.map((record, index) => {
                const statusStyle =
                  record.status === "Present"
                    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    : record.status === "Absent"
                      ? "bg-rose-500/10 text-rose-700 dark:text-rose-400"
                      : "bg-amber-500/10 text-amber-700 dark:text-amber-400";
                return (
                  <div key={`${record.date}-${record.class}-${index}`} className="flex items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="font-medium">{record.class || "Class"}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{record.date}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle}`}>
                        {record.status}
                      </span>
                      {record.fine > 0 && (
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                          Fine ৳{record.fine}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        ) : (
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No attendance records have been saved for you yet.
          </CardContent>
        )}
      </Card>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number | string;
  icon: React.ReactNode;
}) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-2xl font-bold">{value}</p>
        </div>
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </span>
      </CardContent>
    </Card>
  );
}

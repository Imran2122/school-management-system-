"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Check, ClipboardCheck, LoaderCircle, RotateCw, UsersRound } from "lucide-react";
import { toast } from "sonner";
import {
  ATTENDANCE_STATUSES,
  calculateAttendanceFine,
  ALL_STUDENTS_ATTENDANCE_CLASS,
  type AttendanceStatus,
} from "@/lib/attendance";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type AttendanceStudent = {
  id: string;
  name: string;
  studentCode: string;
  email: string;
  phone: string;
  class: string;
};

type Props = {
  initialStudents: AttendanceStudent[];
  initialDate: string;
};

type AttendanceResponse = {
  students: Array<{
    id: string;
    name: string;
    studentCode: string;
    email: string;
    phone: string;
    class: string;
    lateCountBefore: number;
  }>;
  records: Array<{ studentId: string; status: AttendanceStatus; fine: number }>;
  saved: boolean;
  error?: string;
};

const statusStyles: Record<AttendanceStatus, string> = {
  Present: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-400",
  Absent: "border-rose-500/30 bg-rose-500/10 text-rose-700 hover:bg-rose-500/15 dark:text-rose-400",
  Late: "border-amber-500/30 bg-amber-500/10 text-amber-700 hover:bg-amber-500/15 dark:text-amber-400",
};

export function AttendanceManager({ initialStudents, initialDate }: Props) {
  const [date, setDate] = useState(initialDate);
  const [roster, setRoster] = useState<AttendanceResponse["students"]>([]);
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>({});
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    if (!date) return;

    const controller = new AbortController();
    async function loadAttendance() {
      setLoading(true);
      setLoadError("");
      setRoster([]);
      setStatuses({});
      setSaved(false);
      try {
        const params = new URLSearchParams({ date });
        const response = await fetch(`/api/attendance?${params}`, {
          signal: controller.signal,
        });
        const result: AttendanceResponse = await response.json();
        if (!response.ok) {
          throw new Error(result.error ?? "Unable to load attendance");
        }

        setRoster(result.students);
        setStatuses(Object.fromEntries(
          result.records.map((record) => [record.studentId, record.status]),
        ));
        setSaved(result.saved);
      } catch (error) {
        if (controller.signal.aborted) return;
        setLoadError(error instanceof Error ? error.message : "Unable to load attendance");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadAttendance();
    return () => controller.abort();
  }, [date, reloadCount]);

  const rosterStatuses = roster.map((student) => statuses[student.id]);
  const presentCount = rosterStatuses.filter((status) => status === "Present").length;
  const absentCount = rosterStatuses.filter((status) => status === "Absent").length;
  const lateCount = rosterStatuses.filter((status) => status === "Late").length;
  const finesByStudent = Object.fromEntries(
    roster.map((student) => [
      student.id,
      calculateAttendanceFine(statuses[student.id], student.lateCountBefore),
    ]),
  );
  const totalFine = Object.values(finesByStudent).reduce((total, fine) => total + fine, 0);
  const markedCount = presentCount + absentCount + lateCount;
  const unmarkedCount = roster.length - markedCount;

  function markAll(status: AttendanceStatus) {
    setStatuses(Object.fromEntries(roster.map((student) => [student.id, status])));
    setSaved(false);
  }

  function setStudentStatus(studentId: string, status: AttendanceStatus) {
    setStatuses((current) => ({ ...current, [studentId]: status }));
    setSaved(false);
  }

  async function saveAttendance() {
    if (!date || !roster.length || unmarkedCount || saving) return;

    setSaving(true);
    try {
      const response = await fetch("/api/attendance", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          class: ALL_STUDENTS_ATTENDANCE_CLASS,
          records: roster.map((student) => ({
            studentId: student.id,
            status: statuses[student.id],
          })),
        }),
      });
      const result: { error?: string } = await response.json();
      if (!response.ok) {
        throw new Error(result.error ?? "Unable to save attendance");
      }

      setSaved(true);
      toast.success("All student attendance saved successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save attendance");
    } finally {
      setSaving(false);
    }
  }

  if (!initialStudents.length) {
    return (
      <div className="space-y-6">
        <PageHeading />
        <Card className="rounded-2xl">
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <UsersRound className="size-8 text-muted-foreground" />
            <p className="font-semibold">No student accounts found</p>
            <p className="max-w-md text-sm text-muted-foreground">
              Add students from the Students page to start taking attendance.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeading />

      <Card className="gap-0 overflow-hidden rounded-2xl shadow-sm">
        <CardHeader className="border-b bg-muted/20">
          <CardTitle className="text-base">Choose attendance date</CardTitle>
          <CardDescription>
            View every student on one sheet. Absent: ৳50 fine; every 3 Late marks: ৳100.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-5 sm:p-6">
          <label className="grid max-w-sm gap-2 text-sm font-medium" htmlFor="attendance-date">
            Attendance date
            <span className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="attendance-date"
                type="date"
                value={date}
                disabled={saving}
                onChange={(event) => {
                  setDate(event.target.value);
                  setRoster([]);
                  setStatuses({});
                  setSaved(false);
                  setLoading(false);
                  setLoadError("");
                }}
                className="h-11 rounded-xl bg-background pl-10 shadow-sm"
              />
            </span>
          </label>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <SummaryCard label="Students" value={roster.length} color="text-foreground" />
        <SummaryCard label="Present" value={presentCount} color="text-emerald-600 dark:text-emerald-400" />
        <SummaryCard label="Absent" value={absentCount} color="text-rose-600 dark:text-rose-400" />
        <SummaryCard label="Late" value={lateCount} color="text-amber-600 dark:text-amber-400" />
        <SummaryCard label="Total fines" value={`৳${totalFine}`} color="text-amber-600 dark:text-amber-400" />
      </div>

      <Card className="gap-0 overflow-hidden rounded-2xl shadow-sm">
        <CardHeader className="gap-4 border-b bg-muted/20 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle className="text-base">All students attendance</CardTitle>
            <CardDescription>
              {loading ? "Loading student roster..." : `${roster.length} students · ${date}`}
              {saved && !loading ? " · Saved" : ""}
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-muted-foreground">Mark all:</span>
            {ATTENDANCE_STATUSES.map((status) => (
              <Button
                key={status}
                type="button"
                variant="outline"
                size="sm"
                disabled={loading || saving || !roster.length}
                className={statusStyles[status]}
                onClick={() => markAll(status)}
              >
                {status}
              </Button>
            ))}
          </div>
        </CardHeader>

        {loadError ? (
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <p className="text-sm text-destructive">{loadError}</p>
            <Button type="button" variant="outline" onClick={() => setReloadCount((count) => count + 1)}>
              <RotateCw className="size-4" />
              Try again
            </Button>
          </CardContent>
        ) : loading ? (
          <CardContent className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
            <LoaderCircle className="size-4 animate-spin" />
            Loading attendance...
          </CardContent>
        ) : roster.length === 0 ? (
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No students found.
          </CardContent>
        ) : (
          <>
            <CardContent className="p-0">
              <div className="divide-y md:hidden">
                {roster.map((student) => (
                  <StudentAttendanceRow
                    key={student.id}
                    student={student}
                    status={statuses[student.id]}
                    fine={finesByStudent[student.id] ?? 0}
                    onStatusChange={setStudentStatus}
                    disabled={saving || loading}
                  />
                ))}
              </div>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[1080px] text-sm">
                  <thead className="bg-muted/30 text-left">
                    <tr>
                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Student</th>
                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Student ID</th>
                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Class</th>
                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Email</th>
                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Phone</th>
                      <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Attendance status</th>
                      <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">Fine</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roster.map((student) => (
                      <tr key={student.id} className="border-t transition-colors hover:bg-muted/20">
                        <td className="px-6 py-4 font-medium">{student.name}</td>
                        <td className="px-6 py-4 text-muted-foreground">{student.studentCode || "—"}</td>
                        <td className="px-6 py-4 text-muted-foreground">{student.class || "Unassigned"}</td>
                        <td className="px-6 py-4 text-muted-foreground">{student.email || "—"}</td>
                        <td className="px-6 py-4 text-muted-foreground">{student.phone || "—"}</td>
                        <td className="px-6 py-3">
                          <StatusPicker
                            studentId={student.id}
                            status={statuses[student.id]}
                            onChange={setStudentStatus}
                            disabled={saving || loading}
                          />
                        </td>
                        <td className="px-6 py-4 text-right font-semibold text-amber-700 dark:text-amber-400">
                          {finesByStudent[student.id] ? `৳${finesByStudent[student.id]}` : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
            <div className="flex flex-col gap-3 border-t bg-muted/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm text-muted-foreground">
                {unmarkedCount > 0
                  ? `${unmarkedCount} student${unmarkedCount === 1 ? "" : "s"} still need a status`
                  : saved
                    ? "Attendance is saved for all students on this date."
                    : "All students are marked. Submit to save attendance."}
              </p>
              <Button
                type="button"
                disabled={saving || loading || !date || unmarkedCount > 0 || !roster.length}
                onClick={saveAttendance}
                className="h-10 rounded-xl px-5"
              >
                {saving ? <LoaderCircle className="size-4 animate-spin" /> : <ClipboardCheck className="size-4" />}
                {saving ? "Saving..." : saved ? "Update attendance" : "Submit attendance"}
              </Button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

function PageHeading() {
  return (
    <div className="flex items-start gap-4 rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
        <ClipboardCheck className="size-5" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          School management
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">Attendance</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Take attendance for all students and review saved records.
        </p>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="flex items-center justify-between p-4">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className={`text-2xl font-bold ${color}`}>{value}</p>
      </CardContent>
    </Card>
  );
}

function StudentAttendanceRow({
  student,
  status,
  fine,
  onStatusChange,
  disabled,
}: {
  student: AttendanceResponse["students"][number];
  status?: AttendanceStatus;
  fine: number;
  onStatusChange: (studentId: string, status: AttendanceStatus) => void;
  disabled: boolean;
}) {
  return (
    <article className="space-y-3 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold">{student.name}</p>
          <p className="text-xs text-muted-foreground">{student.studentCode || "No student ID"}</p>
          <p className="mt-1 text-xs text-muted-foreground">Class: {student.class || "Unassigned"}</p>
          <p className="mt-1 truncate text-xs text-muted-foreground">
            {[student.email, student.phone].filter(Boolean).join(" · ") || "No contact information"}
          </p>
        </div>
        <div className="shrink-0 text-right">
          {status ? (
            <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}>
              {status}
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">Unmarked</span>
          )}
          {fine > 0 && (
            <p className="mt-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
              Fine ৳{fine}
            </p>
          )}
        </div>
      </div>
      <StatusPicker
        studentId={student.id}
        status={status}
        onChange={onStatusChange}
        disabled={disabled}
      />
    </article>
  );
}

function StatusPicker({
  studentId,
  status,
  onChange,
  disabled,
}: {
  studentId: string;
  status?: AttendanceStatus;
  onChange: (studentId: string, status: AttendanceStatus) => void;
  disabled: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Attendance status">
      {ATTENDANCE_STATUSES.map((option) => (
        <Button
          key={option}
          type="button"
          size="sm"
          variant="outline"
          disabled={disabled}
          aria-pressed={status === option}
          className={`${statusStyles[option]} ${status === option ? "ring-2 ring-current ring-offset-1" : "opacity-70"}`}
          onClick={() => onChange(studentId, option)}
        >
          {status === option && <Check className="size-3.5" />}
          {option}
        </Button>
      ))}
    </div>
  );
}

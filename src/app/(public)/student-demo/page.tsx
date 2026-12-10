import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/shared/Logo";

const metrics = [
  { label: "Attendance", value: "95%", icon: ClipboardCheck },
  { label: "Subjects", value: "8", icon: BookOpen },
  { label: "Average score", value: "88%", icon: BarChart3 },
  { label: "Fee balance", value: "$0", icon: CreditCard },
];

const schedule = [
  { day: "Sunday", time: "09:00", subject: "Mathematics", room: "Room 201" },
  { day: "Sunday", time: "10:00", subject: "English", room: "Room 204" },
  { day: "Monday", time: "09:00", subject: "Science", room: "Lab 1" },
];

const results = [
  { subject: "Mathematics", score: "92%", grade: "A" },
  { subject: "Science", score: "88%", grade: "A-" },
  { subject: "English", score: "90%", grade: "A" },
];

export default function StudentDashboardDemoPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <Link href="/student/login" className="text-sm font-medium text-primary hover:underline">
            Student sign in
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <CalendarDays className="size-3.5" />
              Student dashboard preview
            </p>
            <h1 className="text-3xl font-bold">Welcome, Alex Morgan</h1>
            <p className="mt-1 text-muted-foreground">Grade 8 · Section A</p>
          </div>
          <span className="w-fit rounded-md border px-3 py-1.5 text-xs font-medium text-muted-foreground">
            Demo data — not a real student record
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <Card key={metric.label}>
                <CardHeader className="flex-row items-center justify-between">
                  <CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle>
                  <Icon className="size-5 text-primary" />
                </CardHeader>
                <CardContent><p className="text-2xl font-bold">{metric.value}</p></CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming classes</CardTitle>
              <CardDescription>Example weekly schedule</CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto px-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-y bg-muted/40 text-left">
                    <th className="px-5 py-3 font-medium text-muted-foreground">Day</th>
                    <th className="px-5 py-3 font-medium text-muted-foreground">Time</th>
                    <th className="px-5 py-3 font-medium text-muted-foreground">Subject</th>
                    <th className="px-5 py-3 font-medium text-muted-foreground">Room</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((item) => (
                    <tr key={`${item.day}-${item.time}`} className="border-b last:border-0">
                      <td className="px-5 py-3">{item.day}</td>
                      <td className="px-5 py-3">{item.time}</td>
                      <td className="px-5 py-3">{item.subject}</td>
                      <td className="px-5 py-3">{item.room}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent results</CardTitle>
              <CardDescription>Example assessment scores</CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto px-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-y bg-muted/40 text-left">
                    <th className="px-5 py-3 font-medium text-muted-foreground">Subject</th>
                    <th className="px-5 py-3 font-medium text-muted-foreground">Score</th>
                    <th className="px-5 py-3 font-medium text-muted-foreground">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result) => (
                    <tr key={result.subject} className="border-b last:border-0">
                      <td className="px-5 py-3">{result.subject}</td>
                      <td className="px-5 py-3">{result.score}</td>
                      <td className="px-5 py-3">{result.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/student/login" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/80">
            Sign in to your account
          </Link>
          <Link href="/" className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-accent">
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}

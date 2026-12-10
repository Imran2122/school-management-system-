export default function TeacherAttendancePage() {
  return <div className="space-y-6"><div><h1 className="text-2xl font-bold">Attendance</h1><p className="mt-1 text-muted-foreground">Record and review class attendance.</p></div><div className="grid gap-4 sm:grid-cols-3">{[["Classes","6"],["Students","214"],["Today's average","91%"]].map(([label,value])=><div key={label} className="rounded-xl border bg-card p-5"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></div>)}</div></div>;
}

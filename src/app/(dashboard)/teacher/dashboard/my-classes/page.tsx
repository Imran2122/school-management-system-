export default function TeacherMyClassesPage() {
  return <div className="space-y-6"><div><h1 className="text-2xl font-bold">My Classes</h1><p className="mt-1 text-muted-foreground">Your assigned classes and schedules.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{["Grade 7 - A","Grade 8 - A","Grade 9 - B"].map((name)=><section key={name} className="rounded-xl border bg-card p-5"><h2 className="font-semibold">{name}</h2><p className="mt-2 text-sm text-muted-foreground">Mathematics<br />40 students</p></section>)}</div></div>;
}

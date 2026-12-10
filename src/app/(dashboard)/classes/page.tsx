export default function ClassesPage() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">Classes</h1><p className="mt-1 text-muted-foreground">Browse the school class directory.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {["Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 11"].map((name) => (
          <article key={name} className="rounded-xl border bg-card p-5">
            <h2 className="font-semibold">{name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Multiple sections<br />Viewable by authorized staff</p>
          </article>
        ))}
      </div>
    </div>
  );
}
export default function AdmissionPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold">Admissions</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        Learn about enrollment requirements and join our school community.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          ["1. Submit documents", "Complete the application and provide the required academic records."],
          ["2. Meet the school", "Attend an interview or orientation with the admissions team."],
          ["3. Confirm enrollment", "Review the offer and complete registration and fee payments."],
        ].map(([title, description]) => (
          <article key={title} className="rounded-xl border bg-card p-6">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
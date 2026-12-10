export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold">About our school</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        We provide a safe, inclusive, and academically rigorous learning environment that helps every student develop knowledge, character, and confidence.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          ["Our mission", "Prepare students for academic success and responsible leadership."],
          ["Our values", "Respect, curiosity, integrity, collaboration, and excellence."],
          ["Our community", "A welcoming partnership between students, teachers, and families."],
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
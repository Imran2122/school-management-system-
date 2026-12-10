import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CalendarCheck2,
  GraduationCap,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

const portals = [
  { label: "Student", description: "Classes, routine, and progress", href: "/student/login", icon: GraduationCap },
  { label: "Parent", description: "Stay close to school updates", href: "/parent/login", icon: UsersRound },
  { label: "Teacher", description: "Manage classes and learning", href: "/login", icon: BookOpenCheck },
  { label: "Administrator", description: "School-wide management", href: "/admin/login", icon: ShieldCheck },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07111f] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.12)_1px,transparent_0)] bg-[size:34px_34px] opacity-40" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-24 size-[28rem] rounded-full bg-blue-500/20 blur-[120px] animate-orb" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-40 size-[30rem] rounded-full bg-violet-500/15 blur-[130px] animate-orb-delayed" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-white">
          <span className="grid size-9 place-items-center rounded-lg bg-blue-400/15 text-blue-200 ring-1 ring-blue-300/20">
            <GraduationCap className="size-5" />
          </span>
          <span>School Management</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          <Link className="transition-colors hover:text-white" href="/about">About</Link>
          <Link className="transition-colors hover:text-white" href="/admission">Admissions</Link>
          <Link className="transition-colors hover:text-white" href="/contact">Contact</Link>
        </nav>
        <Link
          href="/login"
          className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/10"
        >
          Sign in
        </Link>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-20">
        <div className="animate-hero-enter">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-4 py-2 text-xs font-medium tracking-wide text-blue-100">
            <span className="size-2 rounded-full bg-emerald-400 animate-soft-pulse" />
            A connected school community
          </div>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl xl:text-7xl">
            Make every
            <span className="block bg-gradient-to-r from-blue-300 via-cyan-200 to-violet-300 bg-clip-text text-transparent">
              school day
            </span>
            work better.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Bring students, families, teachers, and administrators together in one clear, easy-to-use school portal.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/student-demo"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Explore dashboard demo
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/register"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              Create an account
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-emerald-300" />Role-based access</span>
            <span className="inline-flex items-center gap-2"><CalendarCheck2 className="size-4 text-cyan-300" />School tools in one place</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl animate-hero-enter animation-delay-200">
          <div aria-hidden="true" className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/30 to-violet-500/20 blur-2xl" />
          <div className="relative rounded-[1.6rem] border border-white/15 bg-slate-900/80 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl animate-float-soft">
            <div className="rounded-[1.2rem] bg-slate-50 p-5 text-slate-900 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">Student portal preview</p>
                  <h2 className="mt-2 text-xl font-bold">Good morning, Alex</h2>
                  <p className="mt-1 text-sm text-slate-500">A glimpse of the student experience</p>
                </div>
                <div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-blue-100 text-blue-700">
                  <GraduationCap className="size-5" />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  ["Attendance", "95%"],
                  ["Subjects", "8"],
                  ["Average", "A-"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={`rounded-2xl border border-slate-200 bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      index === 1 ? "animation-delay-150" : "animation-delay-300"
                    }`}
                  >
                    <p className="text-[11px] font-medium text-slate-500">{label}</p>
                    <p className="mt-2 text-xl font-bold">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Today&apos;s classes</p>
                    <p className="mt-1 text-xs text-slate-500">Example schedule · demo data</p>
                  </div>
                  <CalendarCheck2 className="size-5 text-blue-700" />
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    ["09:00", "Mathematics", "Room 201"],
                    ["10:30", "Science", "Lab 1"],
                  ].map(([time, subject, room]) => (
                    <div key={subject} className="flex items-center gap-3 text-sm">
                      <span className="w-12 font-semibold text-blue-700">{time}</span>
                      <span className="h-8 w-1 rounded-full bg-gradient-to-b from-blue-500 to-cyan-300" />
                      <span className="flex-1 font-medium">{subject}</span>
                      <span className="text-xs text-slate-500">{room}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-4 text-center text-[11px] text-slate-400">
                Illustrative preview only — sample data, not a real student record
              </p>
            </div>
          </div>
          <div className="absolute -right-5 -top-5 hidden rounded-2xl border border-white/15 bg-slate-900/90 p-3 text-white shadow-xl sm:block animate-float-soft animation-delay-300">
            <BarChart3 className="size-5 text-cyan-300" />
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-300">Choose your portal</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">The right tools for every role.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-400">
              Sign in to your role-specific workspace. Access is protected by your account permissions.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {portals.map((portal, index) => {
              const Icon = portal.icon;
              return (
                <Link
                  key={portal.label}
                  href={portal.href}
                  className={`group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300/40 hover:bg-white/[0.08] animate-hero-enter ${
                    index === 0 ? "animation-delay-100" : index === 1 ? "animation-delay-200" : index === 2 ? "animation-delay-300" : "animation-delay-400"
                  }`}
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-blue-400/10 text-blue-200 transition group-hover:bg-blue-400/20">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-semibold">{portal.label}</h3>
                  <p className="mt-1 text-sm text-slate-400">{portal.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-200">
                    Open portal <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-6 text-center text-xs text-slate-500">
        School Management System · Built for learning communities
      </footer>
    </main>
  );
}

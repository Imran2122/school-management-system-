import { BookOpenCheck, GraduationCap, ShieldCheck, UsersRound } from "lucide-react";
import { Logo } from "@/components/shared/Logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-background lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
      <section className="relative hidden min-h-screen overflow-hidden bg-slate-950 px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
        <div aria-hidden="true" className="absolute -left-32 -top-32 size-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -right-20 size-[28rem] rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
            <GraduationCap className="size-6" />
          </span>
          <span className="text-sm font-semibold tracking-wide">SCHOOL MANAGEMENT</span>
        </div>

        <div className="relative z-10 max-w-xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-blue-200">
            One connected community
          </p>
          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
            A better school day starts here.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
            A secure place for students, families, teachers, and school teams to stay connected.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Student progress", icon: BookOpenCheck },
              { label: "Family updates", icon: UsersRound },
              { label: "Secure access", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2 text-sm text-slate-200">
                  <Icon className="size-4 text-blue-300" />
                  {item.label}
                </div>
              );
            })}
          </div>
        </div>

        <p className="relative z-10 text-sm text-slate-400">
          Learning together. Growing together.
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          {children}
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Secure access to your school community
          </p>
        </div>
      </section>
    </main>
  );
}
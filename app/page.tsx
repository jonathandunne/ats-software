import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, UserRoundSearch } from "lucide-react";

const entryPoints = [
  {
    href: "/recruiter" as const,
    title: "Recruiter workspace",
    description: "Manage open roles, review applicants, and progress candidates through hiring stages.",
    icon: BriefcaseBusiness,
  },
  {
    href: "/candidate" as const,
    title: "Candidate portal",
    description: "Browse jobs, review role details, and submit applications in a few fields.",
    icon: UserRoundSearch,
  },
];

export default function Home() {
  return (
    <main className="app-shell flex items-center">
      <div className="grid w-full gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <section className="panel overflow-hidden bg-ink text-white">
          <div className="flex h-full flex-col justify-between gap-10 p-8 sm:p-10">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">HireFlow ATS</p>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
                A clean hiring workflow for fast-moving teams.
              </h1>
              <p className="max-w-xl text-base text-white/72 sm:text-lg">
                Seeded demo data, recruiter and candidate entry points, and a local Prisma + SQLite stack ready for development.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {entryPoints.map(({ href, title, description, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 hover:bg-white/10"
                >
                  <Icon className="mb-4 h-8 w-8 text-accent" />
                  <h2 className="text-xl font-semibold">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-white/72">{description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
                    Enter <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="panel p-8 sm:p-10">
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.3em] text-slate">MVP scope</p>
            <h2 className="text-3xl font-semibold tracking-tight">What this app includes</h2>
            <ul className="space-y-3 text-sm leading-6 text-slate sm:text-base">
              <li>Recruiter dashboard with seeded jobs and applicants.</li>
              <li>Candidate-facing job board, details, and application flow.</li>
              <li>Prisma schema with SQLite for straightforward local setup.</li>
              <li>Responsive Tailwind UI built on Next.js App Router.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
